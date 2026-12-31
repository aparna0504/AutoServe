const db = require("../config/db");
const PDFDocument = require("pdfkit");
const { renderInvoice } = require("../utils/invoicePdf");

// ============================================================
// CREATE INVOICE
// POST /api/invoices
// ============================================================

exports.createInvoice = async (req, res) => {
  try {
    const { booking_id } = req.body;

    if (!booking_id) {
      return res.status(400).json({
        message: "booking_id is required",
      });
    }

    // --------------------------------------------------------
    // Check booking
    // --------------------------------------------------------

    const [bookings] = await db.query(
      `
      SELECT
        b.id,
        b.status,
        b.service_type,
        b.total_amount,
        b.booking_date,
        b.time_slot,
        b.user_id,
        v.reg_no,
        v.make,
        v.model
      FROM bookings b
      JOIN vehicles v
        ON b.vehicle_id = v.id
      WHERE b.id = ?
      `,
      [booking_id]
    );

    if (bookings.length === 0) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    const booking = bookings[0];

    // Invoice only after completion
    if (booking.status !== "Completed") {
      return res.status(400).json({
        message: "Invoice can only be generated after service is completed",
      });
    }

    // --------------------------------------------------------
    // Check if invoice already exists
    // --------------------------------------------------------

    const [existing] = await db.query(
      `
      SELECT *
      FROM invoices
      WHERE booking_id = ?
      `,
      [booking_id]
    );

    if (existing.length > 0) {
      return res.json({
        message: "Invoice already exists",
        invoice: existing[0],
      });
    }

    // --------------------------------------------------------
    // Invoice values
    // --------------------------------------------------------

    const service_charge = 0;
    const parts_charge = 0;

    const total_amount = Number(service_charge) + Number(parts_charge);

    const invoice_number = "INV-" + String(booking_id).padStart(4, "0");

    // --------------------------------------------------------
    // Insert invoice
    // --------------------------------------------------------

    const [result] = await db.query(
      `
      INSERT INTO invoices
      (
        booking_id,
        invoice_number,
        service_charge,
        parts_charge,
        total_amount
      )
      VALUES (?, ?, ?, ?, ?)
      `,
      [booking_id, invoice_number, service_charge, parts_charge, total_amount]
    );

    res.status(201).json({
      message: "Invoice created successfully",
      id: result.insertId,
      invoice_number,
    });
  } catch (error) {
    console.error("Create invoice error:", error);

    res.status(500).json({
      message: "Failed to create invoice",
      error: error.message,
    });
  }
};

// ============================================================
// GET INVOICE
// GET /api/invoices/:bookingId
// ============================================================

exports.getInvoice = async (req, res) => {
  try {
    const bookingId = req.params.bookingId;

    const [rows] = await db.query(
      `
      SELECT
        i.*,

        b.id AS booking_id,
        b.status,
        b.service_type,
        b.total_amount,
        b.booking_date,
        b.time_slot,
        b.user_id,

        u.name AS customer_name,
        u.email AS customer_email,

        v.reg_no,
        v.make,
        v.model,

        t.name AS technician_name,
        t.specialization AS technician_specialization

      FROM invoices i

      JOIN bookings b
        ON i.booking_id = b.id

      JOIN users u
        ON b.user_id = u.id

      JOIN vehicles v
        ON b.vehicle_id = v.id

      LEFT JOIN technicians t
        ON b.technician_id = t.id

      WHERE i.booking_id = ?
      `,
      [bookingId]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Invoice not found",
      });
    }

    const invoice = rows[0];

    // --------------------------------------------------------
    // Customer can only see their own invoice
    // --------------------------------------------------------

    if (
      req.user.role === "customer" &&
      Number(invoice.user_id) !== Number(req.user.id)
    ) {
      return res.status(403).json({
        message: "You are not allowed to access this invoice",
      });
    }

    // --------------------------------------------------------
    // Invoice only after completion
    // --------------------------------------------------------

    if (invoice.status !== "Completed") {
      return res.status(400).json({
        message: "Invoice is available only after service completion",
      });
    }

    res.json(invoice);
  } catch (error) {
    console.error("Get invoice error:", error);

    res.status(500).json({
      message: "Failed to get invoice",
      error: error.message,
    });
  }
};

// ============================================================
// DOWNLOAD INVOICE PDF
// GET /api/invoices/:bookingId/pdf
// ============================================================

exports.downloadInvoice = async (req, res) => {
  try {
    const bookingId = req.params.bookingId;

    // --------------------------------------------------------
    // Get booking + customer + vehicle + technician
    // --------------------------------------------------------

    const [rows] = await db.query(
      `
      SELECT
        b.id AS booking_id,
        b.status,
        b.service_type,
        b.total_amount,
        b.booking_date,
        b.time_slot,
        b.user_id,
        b.notes,

        u.name AS customer_name,
        u.email AS customer_email,
        u.phone AS customer_phone,

        v.reg_no,
        v.make,
        v.model,

        t.name AS technician_name,
        t.specialization AS technician_specialization

      FROM bookings b

      JOIN users u
        ON b.user_id = u.id

      JOIN vehicles v
        ON b.vehicle_id = v.id

      LEFT JOIN technicians t
        ON b.technician_id = t.id

      WHERE b.id = ?
      `,
      [bookingId]
    );

    // --------------------------------------------------------
    // Booking not found
    // --------------------------------------------------------

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    const booking = rows[0];

    // --------------------------------------------------------
    // Only completed bookings can have invoices
    // --------------------------------------------------------

    if (booking.status !== "Completed") {
      return res.status(400).json({
        message: "Invoice is available only after service is completed",
      });
    }

    // --------------------------------------------------------
    // Customer security
    // --------------------------------------------------------

    if (
      req.user.role === "customer" &&
      Number(booking.user_id) !== Number(req.user.id)
    ) {
      return res.status(403).json({
        message: "You are not allowed to download this invoice",
      });
    }

    // --------------------------------------------------------
    // Find invoice
    // --------------------------------------------------------

    let [invoiceRows] = await db.query(
      `
      SELECT *
      FROM invoices
      WHERE booking_id = ?
      `,
      [bookingId]
    );

    // --------------------------------------------------------
    // Automatically create invoice if it doesn't exist
    // --------------------------------------------------------

    if (invoiceRows.length === 0) {
      const service_charge = Number(booking.total_amount || 0);
      const parts_charge = 0;

      const total_amount = Number(service_charge) + Number(parts_charge);

      const invoice_number = "INV-" + String(bookingId).padStart(4, "0");

      await db.query(
        `
        INSERT INTO invoices
        (
          booking_id,
          invoice_number,
          service_charge,
          parts_charge,
          total_amount
        )
        VALUES (?, ?, ?, ?, ?)
        `,
        [bookingId, invoice_number, service_charge, parts_charge, total_amount]
      );

      [invoiceRows] = await db.query(
        `
        SELECT *
        FROM invoices
        WHERE booking_id = ?
        `,
        [bookingId]
      );
    }

    const invoice = invoiceRows[0];

    // ========================================================
    // CREATE PDF  (layout lives in utils/invoicePdf.js)
    // ========================================================

    const doc = new PDFDocument({
      size: "A4",
      margin: 0,
      info: {
        Title: `Invoice ${invoice.invoice_number}`,
        Author: "AutoServe",
      },
    });

    res.setHeader("Content-Type", "application/pdf");

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="Invoice-BK${bookingId}.pdf"`
    );

    doc.pipe(res);

    renderInvoice(doc, {
      ...booking,
      invoice_number: invoice.invoice_number,
      invoice_date: invoice.created_at || new Date(),
      booking_id: bookingId,
    });

    // ========================================================
    // FINISH PDF
    // ========================================================

    doc.end();
  } catch (error) {
    console.error("Download invoice error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        message: "Failed to download invoice",
        error: error.message,
      });
    }
  }
};

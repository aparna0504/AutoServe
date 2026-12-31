// // const db = require("../config/db");

// // // GET /api/bookings
// // // Customer  → sees only their own bookings
// // // Admin     → sees all bookings with customer name
// // async function getBookings(req, res) {
// //   try {
// //     let rows;
// //     if (req.user.role === "admin") {
// //       [rows] = await db.query(`
// //         SELECT
// //           b.*,
// //           u.name  AS customer_name,
// //           v.reg_no, v.make, v.model
// //         FROM bookings b
// //         JOIN users    u ON b.user_id    = u.id
// //         JOIN vehicles v ON b.vehicle_id = v.id
// //         ORDER BY b.created_at DESC
// //       `);
// //     } else {
// //       [rows] = await db.query(`
// //         SELECT
// //           b.*,
// //           v.reg_no, v.make, v.model
// //         FROM bookings b
// //         JOIN vehicles v ON b.vehicle_id = v.id
// //         WHERE b.user_id = ?
// //         ORDER BY b.created_at DESC
// //       `, [req.user.id]);
// //     }
// //     res.json(rows);
// //   } catch (err) {
// //     res.status(500).json({ message: "Server error.", error: err.message });
// //   }
// // }

// // // POST /api/bookings
// // async function createBooking(req, res) {
// //   const { vehicle_id, service_type, booking_date, time_slot, notes } = req.body;

// //   if (!vehicle_id || !service_type || !booking_date || !time_slot) {
// //     return res.status(400).json({ message: "vehicle_id, service_type, booking_date and time_slot are required." });
// //   }

// //   try {
// //     const [result] = await db.query(
// //       "INSERT INTO bookings (user_id, vehicle_id, service_type, booking_date, time_slot, notes) VALUES (?,?,?,?,?,?)",
// //       [req.user.id, technician_id,vehicle_id, service_type, booking_date, time_slot, notes || ""]
// //     );
// //     res.status(201).json({ message: "Booking created successfully.", id: result.insertId });
// //   } catch (err) {
// //     res.status(500).json({ message: "Server error.", error: err.message });
// //   }
// // }

// // // PUT /api/bookings/:id/status  — admin only
// // async function updateStatus(req, res) {
// //   const { status } = req.body;
// //   const allowed = ["Pending", "In Progress", "Completed"];

// //   if (!allowed.includes(status)) {
// //     return res.status(400).json({ message: "Status must be: Pending | In Progress | Completed" });
// //   }

// //   try {
// //     await db.query(
// //       "UPDATE bookings SET status=? WHERE id=?",
// //       [status, req.params.id]
// //     );
// //     res.json({ message: "Status updated successfully." });
// //   } catch (err) {
// //     res.status(500).json({ message: "Server error.", error: err.message });
// //   }
// // }

// // module.exports = { getBookings, createBooking, updateStatus };

// const db = require("../config/db");

// // ============================================================
// // GET /api/bookings
// // Customer → own bookings
// // Admin    → all bookings
// // ============================================================
// exports.getBookings = async (req, res) => {
//   try {
//     let rows;

//     if (req.user.role === "admin") {
//       [rows] = await db.query(`
//         SELECT
//           b.id,
//           b.user_id,
//           b.technician_id,
//           b.vehicle_id,
//           b.service_type,
//           b.total_amount,
//           b.booking_date,
//           b.time_slot,
//           b.status,
//           b.notes,
//           b.created_at,

//           u.name AS customer_name,
//           u.email AS customer_email,

//           v.reg_no,
//           v.make,
//           v.model,

//           t.name AS technician_name,
//           t.email AS technician_email,
//           t.phone AS technician_phone,
//           t.specialization AS technician_specialization

//         FROM bookings b

//         JOIN users u
//           ON b.user_id = u.id

//         JOIN vehicles v
//           ON b.vehicle_id = v.id

//         LEFT JOIN technicians t
//           ON b.technician_id = t.id

//         ORDER BY b.created_at DESC
//       `);
//     } else {
//       [rows] = await db.query(`
//         SELECT
//           b.id,
//           b.user_id,
//           b.technician_id,
//           b.vehicle_id,
//           b.service_type,
//           b.total_amount,
//           b.booking_date,
//           b.time_slot,
//           b.status,
//           b.notes,
//           b.created_at,

//           v.reg_no,
//           v.make,
//           v.model,

//           t.name AS technician_name,
//           t.specialization AS technician_specialization

//         FROM bookings b

//         JOIN vehicles v
//           ON b.vehicle_id = v.id

//         LEFT JOIN technicians t
//           ON b.technician_id = t.id

//         WHERE b.user_id = ?

//         ORDER BY b.created_at DESC
//       `, [req.user.id]);
//     }

//     res.json(rows);

//   } catch (error) {

//     console.error("Get bookings error:", error);

//     res.status(500).json({
//       message: "Failed to load bookings",
//       error: error.message
//     });
//   }
// };


// // ============================================================
// // POST /api/bookings
// // Customer creates booking with selected technician
// // ============================================================
// exports.createBooking = async (req, res) => {
//   try {

//     const user_id = req.user.id;

//     const {
//       vehicle_id,
//       service_type,
//       booking_date,
//       time_slot,
//       technician_id,
//       notes
//     } = req.body;


//     // Validate required fields
//     if (
//       !vehicle_id ||
//       !service_type ||
//       !booking_date ||
//       !time_slot ||
//       !technician_id
//     ) {
//       return res.status(400).json({
//         message:
//           "Vehicle, service, date, time and technician are required"
//       });
//     }


//     // ========================================================
//     // Check vehicle belongs to logged-in customer
//     // ========================================================
//     const [vehicle] = await db.query(
//       `
//       SELECT id
//       FROM vehicles
//       WHERE id = ? AND user_id = ?
//       `,
//       [vehicle_id, user_id]
//     );

//     if (vehicle.length === 0) {
//       return res.status(400).json({
//         message: "Invalid vehicle selected"
//       });
//     }


//     // ========================================================
//     // Check technician exists
//     // ========================================================
//     const [technician] = await db.query(
//       `
//       SELECT id
//       FROM technicians
//       WHERE id = ?
//       `,
//       [technician_id]
//     );

//     if (technician.length === 0) {
//       return res.status(400).json({
//         message: "Selected technician does not exist"
//       });
//     }


//     // ========================================================
//     // Check technician availability
//     // Same technician + same date + same time
//     // ========================================================
//     const [existingBooking] = await db.query(
//       `
//       SELECT id
//       FROM bookings
//       WHERE technician_id = ?
//         AND booking_date = ?
//         AND time_slot = ?
//         AND status NOT IN ('Completed', 'Cancelled')
//       `,
//       [
//         technician_id,
//         booking_date,
//         time_slot
//       ]
//     );


//     if (existingBooking.length > 0) {
//       return res.status(400).json({
//         message:
//           "This technician is already booked for the selected date and time."
//       });
//     }


//     // ========================================================
//     // Create booking
//     // ========================================================
//     const [result] = await db.query(
//       `
//       INSERT INTO bookings
//       (
//         user_id,
//         technician_id,
//         vehicle_id,
//         service_type,
//         booking_date,
//         time_slot,
//         notes,
//         status
//       )
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
//       `,
//       [
//         user_id,
//         technician_id,
//         vehicle_id,
//         service_type,
//         booking_date,
//         time_slot,
//         notes || null,
//         "Pending"
//       ]
//     );


//     res.status(201).json({
//       message: "Booking created successfully",
//       id: result.insertId
//     });

//   } catch (error) {

//     console.error("Create booking error:", error);

//     res.status(500).json({
//       message: "Failed to create booking",
//       error: error.message
//     });
//   }
// };


// // ============================================================
// // PUT /api/bookings/:id/status
// // Admin updates booking status
// // ============================================================
// // exports.updateStatus = async (req, res) => {

// //   try {

// //     const { status, total_amount } = req.body;

// //     const allowedStatuses = [
// //       "Pending",
// //       "In Progress",
// //       "Completed"
// //     ];


// //     if (!allowedStatuses.includes(status)) {
// //       return res.status(400).json({
// //         message:
// //           "Status must be: Pending | In Progress | Completed"
// //       });
// //     }


// //     const [result] = await db.query(
// //       `
// //       UPDATE bookings
// //       SET status = ?
// //       WHERE id = ?
// //       `,
// //       [
// //         status,
// //         req.params.id
// //       ]
// //     );


// //     if (result.affectedRows === 0) {
// //       return res.status(404).json({
// //         message: "Booking not found"
// //       });
// //     }


// //     res.json({
// //       message: "Status updated successfully"
// //     });

// //   } catch (error) {

// //     console.error("Update status error:", error);

// //     res.status(500).json({
// //       message: "Failed to update booking status",
// //       error: error.message
// //     });
// //   }
// // };

// exports.updateStatus = async (req, res) => {
//   try {

//     const { status, total_amount } = req.body;
//     const bookingId = req.params.id;

//     // Validate status
//     if (!["Pending", "In Progress", "Completed", "Cancelled"].includes(status)) {
//       return res.status(400).json({
//         message: "Status must be: Pending | In Progress | Completed | Cancelled"
//       });
//     }

//     // ========================================================
//     // COMPLETED
//     // ========================================================

//     if (status === "Completed") {

//       if (
//         total_amount === undefined ||
//         total_amount === null ||
//         total_amount === "" ||
//         Number(total_amount) <= 0
//       ) {
//         return res.status(400).json({
//           message:
//             "Total service amount is required when completing booking"
//         });
//       }

//       await db.query(
//         `
//         UPDATE bookings
//         SET
//           status = ?,
//           total_amount = ?
//         WHERE id = ?
//         `,
//         [
//           status,
//           Number(total_amount),
//           bookingId
//         ]
//       );

//     }

//     // ========================================================
//     // OTHER STATUS
//     // ========================================================

//     else {

//       await db.query(
//         `
//         UPDATE bookings
//         SET status = ?
//         WHERE id = ?
//         `,
//         [
//           status,
//           bookingId
//         ]
//       );

//     }

//     res.json({
//       message: "Booking updated successfully"
//     });

//   } catch (error) {

//     console.error(
//       "Update booking status error:",
//       error
//     );

//     res.status(500).json({
//       message: "Failed to update booking",
//       error: error.message
//     });

//   }
// };

// // ============================================================
// // PUT /api/bookings/:id/cancel
// // Customer cancels own booking (only before work starts)
// // ============================================================
// exports.cancelBooking = async (req, res) => {
//   try {
//     const [rows] = await db.query(
//       "SELECT id, status FROM bookings WHERE id = ? AND user_id = ?",
//       [req.params.id, req.user.id]
//     );

//     if (rows.length === 0) {
//       return res.status(404).json({ message: "Booking not found" });
//     }

//     if (rows[0].status !== "Pending") {
//       return res.status(400).json({
//         message: "Only pending bookings can be cancelled. Work has already started or finished."
//       });
//     }

//     await db.query("UPDATE bookings SET status = 'Cancelled' WHERE id = ?", [req.params.id]);

//     res.json({ message: "Booking cancelled" });
//   } catch (error) {
//     console.error("Cancel booking error:", error);
//     res.status(500).json({ message: "Failed to cancel booking", error: error.message });
//   }
// };


// // ============================================================
// // PUT /api/bookings/:id/reschedule
// // Customer changes date / time of own pending booking
// // ============================================================
// exports.rescheduleBooking = async (req, res) => {
//   try {
//     const { booking_date, time_slot } = req.body;

//     if (!booking_date || !time_slot) {
//       return res.status(400).json({ message: "New date and time are required" });
//     }

//     const today = new Date().toISOString().split("T")[0];
//     if (booking_date < today) {
//       return res.status(400).json({ message: "Please choose a date that is not in the past" });
//     }

//     const [rows] = await db.query(
//       "SELECT id, status, technician_id FROM bookings WHERE id = ? AND user_id = ?",
//       [req.params.id, req.user.id]
//     );

//     if (rows.length === 0) {
//       return res.status(404).json({ message: "Booking not found" });
//     }

//     if (rows[0].status !== "Pending") {
//       return res.status(400).json({
//         message: "Only pending bookings can be rescheduled. Work has already started or finished."
//       });
//     }

//     // Same technician must be free at the new date and time
//     const [clash] = await db.query(
//       `
//       SELECT id
//       FROM bookings
//       WHERE technician_id = ?
//         AND booking_date = ?
//         AND time_slot = ?
//         AND status NOT IN ('Completed', 'Cancelled')
//         AND id != ?
//       `,
//       [rows[0].technician_id, booking_date, time_slot, req.params.id]
//     );

//     if (clash.length > 0) {
//       return res.status(400).json({
//         message: "This technician is already booked for the selected date and time. Please pick another slot."
//       });
//     }

//     await db.query(
//       "UPDATE bookings SET booking_date = ?, time_slot = ? WHERE id = ?",
//       [booking_date, time_slot, req.params.id]
//     );

//     res.json({ message: "Booking rescheduled" });
//   } catch (error) {
//     console.error("Reschedule booking error:", error);
//     res.status(500).json({ message: "Failed to reschedule booking", error: error.message });
//   }
// };

const db = require("../config/db");

// ============================================================
// Date / time validation
// ============================================================
const SLOTS = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];

const pad = (n) => String(n).padStart(2, "0");

// Local date as YYYY-MM-DD (toISOString() is UTC and gives the wrong day in India)
const localDate = (d = new Date()) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// "09:00 AM" -> minutes since midnight (540), "02:00 PM" -> 840
function slotMinutes(slot) {
  const m = /^(\d{2}):(\d{2}) (AM|PM)$/.exec(slot);
  let h = Number(m[1]) % 12;
  if (m[3] === "PM") h += 12;
  return h * 60 + Number(m[2]);
}

// Returns an error message, or null when the date and time are valid
function checkSchedule(date, slot) {
  if (!SLOTS.includes(slot)) return "Please choose a valid time slot.";

  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return "Please choose a valid date.";
  }
  const parsed = new Date(date + "T00:00:00Z");
  if (isNaN(parsed) || parsed.toISOString().slice(0, 10) !== date) {
    return "Please choose a valid date.";
  }

  const today = localDate();
  if (date < today) return "Please choose a date that is not in the past.";

  const max = new Date();
  max.setDate(max.getDate() + 90);
  if (date > localDate(max)) return "Bookings can be made up to 90 days ahead.";

  // Same-day booking: the slot must still be in the future
  if (date === today) {
    const now = new Date();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    if (slotMinutes(slot) <= nowMinutes) {
      return "That time slot has already passed today. Please choose a later slot.";
    }
  }
  return null;
}

// ============================================================
// GET /api/bookings
// Customer → own bookings
// Admin    → all bookings
// ============================================================
exports.getBookings = async (req, res) => {
  try {
    let rows;

    if (req.user.role === "admin") {
      [rows] = await db.query(`
        SELECT
          b.id,
          b.user_id,
          b.technician_id,
          b.vehicle_id,
          b.service_type,
          b.total_amount,
          b.booking_date,
          b.time_slot,
          b.status,
          b.notes,
          b.created_at,

          u.name AS customer_name,
          u.email AS customer_email,

          v.reg_no,
          v.make,
          v.model,

          t.name AS technician_name,
          t.email AS technician_email,
          t.phone AS technician_phone,
          t.specialization AS technician_specialization

        FROM bookings b

        JOIN users u
          ON b.user_id = u.id

        JOIN vehicles v
          ON b.vehicle_id = v.id

        LEFT JOIN technicians t
          ON b.technician_id = t.id

        ORDER BY b.created_at DESC
      `);
    } else {
      [rows] = await db.query(`
        SELECT
          b.id,
          b.user_id,
          b.technician_id,
          b.vehicle_id,
          b.service_type,
          b.total_amount,
          b.booking_date,
          b.time_slot,
          b.status,
          b.notes,
          b.created_at,

          v.reg_no,
          v.make,
          v.model,

          t.name AS technician_name,
          t.specialization AS technician_specialization

        FROM bookings b

        JOIN vehicles v
          ON b.vehicle_id = v.id

        LEFT JOIN technicians t
          ON b.technician_id = t.id

        WHERE b.user_id = ?

        ORDER BY b.created_at DESC
      `, [req.user.id]);
    }

    res.json(rows);

  } catch (error) {
    console.error("Get bookings error:", error);
    res.status(500).json({
      message: "Failed to load bookings",
      error: error.message
    });
  }
};


// ============================================================
// POST /api/bookings
// Customer creates booking with selected technician
// ============================================================
exports.createBooking = async (req, res) => {
  try {
    const user_id = req.user.id;

    const {
      vehicle_id,
      service_type,
      booking_date,
      time_slot,
      technician_id,
      notes
    } = req.body;

    // Validate required fields
    if (
      !vehicle_id ||
      !service_type ||
      !booking_date ||
      !time_slot ||
      !technician_id
    ) {
      return res.status(400).json({
        message: "Vehicle, service, date, time and technician are required"
      });
    }

    // Validate date and time (rejects past dates and passed slots today)
    const scheduleError = checkSchedule(booking_date, time_slot);
    if (scheduleError) {
      return res.status(400).json({ message: scheduleError });
    }

    // Vehicle must belong to the logged-in customer
    const [vehicle] = await db.query(
      "SELECT id FROM vehicles WHERE id = ? AND user_id = ?",
      [vehicle_id, user_id]
    );

    if (vehicle.length === 0) {
      return res.status(400).json({ message: "Invalid vehicle selected" });
    }

    // Technician must exist
    const [technician] = await db.query(
      "SELECT id FROM technicians WHERE id = ?",
      [technician_id]
    );

    if (technician.length === 0) {
      return res.status(400).json({
        message: "Selected technician does not exist"
      });
    }

    // Technician availability: same technician + same date + same time
    const [existingBooking] = await db.query(
      `
      SELECT id
      FROM bookings
      WHERE technician_id = ?
        AND booking_date = ?
        AND time_slot = ?
        AND status NOT IN ('Completed', 'Cancelled')
      `,
      [technician_id, booking_date, time_slot]
    );

    if (existingBooking.length > 0) {
      return res.status(400).json({
        message: "This technician is already booked for the selected date and time."
      });
    }

    // Vehicle availability: one vehicle cannot have two bookings at the same time
    const [vehicleBusy] = await db.query(
      `
      SELECT id
      FROM bookings
      WHERE vehicle_id = ?
        AND booking_date = ?
        AND time_slot = ?
        AND status NOT IN ('Completed', 'Cancelled')
      `,
      [vehicle_id, booking_date, time_slot]
    );

    if (vehicleBusy.length > 0) {
      return res.status(400).json({
        message: "This vehicle already has a booking at that date and time."
      });
    }

    // Create booking
    const [result] = await db.query(
      `
      INSERT INTO bookings
      (
        user_id,
        technician_id,
        vehicle_id,
        service_type,
        booking_date,
        time_slot,
        notes,
        status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        user_id,
        technician_id,
        vehicle_id,
        service_type,
        booking_date,
        time_slot,
        notes || null,
        "Pending"
      ]
    );

    res.status(201).json({
      message: "Booking created successfully",
      id: result.insertId
    });

  } catch (error) {
    console.error("Create booking error:", error);
    res.status(500).json({
      message: "Failed to create booking",
      error: error.message
    });
  }
};


// ============================================================
// PUT /api/bookings/:id/status
// Admin updates booking status
// ============================================================
exports.updateStatus = async (req, res) => {
  try {
    const { status, total_amount } = req.body;
    const bookingId = req.params.id;

    // Validate status
    if (!["Pending", "In Progress", "Completed", "Cancelled"].includes(status)) {
      return res.status(400).json({
        message: "Status must be: Pending | In Progress | Completed | Cancelled"
      });
    }

    // COMPLETED: amount is required
    if (status === "Completed") {
      if (
        total_amount === undefined ||
        total_amount === null ||
        total_amount === "" ||
        Number(total_amount) <= 0
      ) {
        return res.status(400).json({
          message: "Total service amount is required when completing booking"
        });
      }

      await db.query(
        `
        UPDATE bookings
        SET
          status = ?,
          total_amount = ?
        WHERE id = ?
        `,
        [status, Number(total_amount), bookingId]
      );
    }

    // OTHER STATUS
    else {
      await db.query(
        `
        UPDATE bookings
        SET status = ?
        WHERE id = ?
        `,
        [status, bookingId]
      );
    }

    res.json({ message: "Booking updated successfully" });

  } catch (error) {
    console.error("Update booking status error:", error);
    res.status(500).json({
      message: "Failed to update booking",
      error: error.message
    });
  }
};


// ============================================================
// PUT /api/bookings/:id/cancel
// Customer cancels own booking (only before work starts)
// ============================================================
exports.cancelBooking = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, status FROM bookings WHERE id = ? AND user_id = ?",
      [req.params.id, req.user.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (rows[0].status !== "Pending") {
      return res.status(400).json({
        message: "Only pending bookings can be cancelled. Work has already started or finished."
      });
    }

    await db.query("UPDATE bookings SET status = 'Cancelled' WHERE id = ?", [req.params.id]);

    res.json({ message: "Booking cancelled" });
  } catch (error) {
    console.error("Cancel booking error:", error);
    res.status(500).json({ message: "Failed to cancel booking", error: error.message });
  }
};


// ============================================================
// PUT /api/bookings/:id/reschedule
// Customer changes date / time of own pending booking
// ============================================================
exports.rescheduleBooking = async (req, res) => {
  try {
    const { booking_date, time_slot } = req.body;

    if (!booking_date || !time_slot) {
      return res.status(400).json({ message: "New date and time are required" });
    }

    // Validate date and time (rejects past dates and passed slots today)
    const scheduleError = checkSchedule(booking_date, time_slot);
    if (scheduleError) {
      return res.status(400).json({ message: scheduleError });
    }

    const [rows] = await db.query(
      "SELECT id, status, technician_id, vehicle_id FROM bookings WHERE id = ? AND user_id = ?",
      [req.params.id, req.user.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (rows[0].status !== "Pending") {
      return res.status(400).json({
        message: "Only pending bookings can be rescheduled. Work has already started or finished."
      });
    }

    // The same technician or the same vehicle must be free at the new time
    const [clash] = await db.query(
      `
      SELECT id
      FROM bookings
      WHERE (technician_id = ? OR vehicle_id = ?)
        AND booking_date = ?
        AND time_slot = ?
        AND status NOT IN ('Completed', 'Cancelled')
        AND id != ?
      `,
      [rows[0].technician_id, rows[0].vehicle_id, booking_date, time_slot, req.params.id]
    );

    if (clash.length > 0) {
      return res.status(400).json({
        message: "That slot is already taken for this technician or vehicle. Please pick another slot."
      });
    }

    await db.query(
      "UPDATE bookings SET booking_date = ?, time_slot = ? WHERE id = ?",
      [booking_date, time_slot, req.params.id]
    );

    res.json({ message: "Booking rescheduled" });
  } catch (error) {
    console.error("Reschedule booking error:", error);
    res.status(500).json({ message: "Failed to reschedule booking", error: error.message });
  }
};
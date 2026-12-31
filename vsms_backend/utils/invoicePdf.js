// Draws the AutoServe service invoice onto a PDFKit document (A4, one page).
// Only plain Helvetica is used, so the rupee symbol is written as "Rs.".

const NAVY = "#1a1a2e";
const BRAND = "#e94560";
const TEXT = "#1f2937";
const MUTED = "#6b7280";
const LINE = "#e5e7eb";
const SOFT = "#f6f7fb";
const GREEN = "#047857";

const PAGE_W = 595.28;
const M = 40;                  // side margin
const W = PAGE_W - M * 2;      // content width

const money = (n) =>
  Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const fmtDate = (d) => {
  const date = d instanceof Date ? d : new Date(String(d).slice(0, 10) + "T00:00:00");
  if (isNaN(date)) return String(d || "");
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

// ── amount in words (Indian system) ─────────────────────────
const ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven",
  "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

function below1000(n) {
  let s = "";
  if (n >= 100) { s += ONES[Math.floor(n / 100)] + " Hundred "; n %= 100; }
  if (n >= 20) { s += TENS[Math.floor(n / 10)] + " "; n %= 10; }
  if (n > 0) s += ONES[n] + " ";
  return s;
}

function amountInWords(amount) {
  const rupees = Math.floor(amount);
  const paise = Math.round((amount - rupees) * 100);
  if (rupees === 0 && paise === 0) return "Zero Rupees Only";

  let n = rupees, words = "";
  const crore = Math.floor(n / 10000000); n %= 10000000;
  const lakh = Math.floor(n / 100000); n %= 100000;
  const thousand = Math.floor(n / 1000); n %= 1000;
  if (crore) words += below1000(crore) + "Crore ";
  if (lakh) words += below1000(lakh) + "Lakh ";
  if (thousand) words += below1000(thousand) + "Thousand ";
  words += below1000(n);
  words = words.trim() + " Rupees";
  if (paise) words += " and " + below1000(paise).trim() + " Paise";
  return words + " Only";
}

// ── small drawing helpers ───────────────────────────────────
function label(doc, text, x, y, opts = {}) {
  doc.font("Helvetica-Bold").fontSize(7.5).fillColor(MUTED)
    .text(text.toUpperCase(), x, y, { characterSpacing: 0.8, lineBreak: false, ...opts });
}

function value(doc, text, x, y, opts = {}) {
  doc.font("Helvetica-Bold").fontSize(10.5).fillColor(TEXT)
    .text(String(text), x, y, { lineBreak: false, ...opts });
}

function field(doc, name, text, x, y, w) {
  label(doc, name, x, y);
  doc.font("Helvetica-Bold").fontSize(10.5).fillColor(TEXT)
    .text(String(text || "-"), x, y + 12, { width: w, height: 28, ellipsis: true });
}

/**
 * @param doc     PDFKit document (created with margin: 0)
 * @param data    { invoice_number, invoice_date, booking_id, customer_name, customer_email, customer_phone,
 *                  reg_no, make, model, service_type, booking_date, time_slot,
 *                  technician_name, technician_specialization, total_amount, notes }
 */
function renderInvoice(doc, data) {
  const amount = Number(data.total_amount || 0);

  // ── Header band ───────────────────────────────────────────
  doc.rect(0, 0, PAGE_W, 112).fill(NAVY);
  doc.rect(0, 112, PAGE_W, 4).fill(BRAND);

  doc.roundedRect(M, 34, 44, 44, 10).fill(BRAND);
  doc.font("Helvetica-Bold").fontSize(24).fillColor("#ffffff").text("A", M, 44, { width: 44, align: "center", lineBreak: false });

  doc.font("Helvetica-Bold").fontSize(21).fillColor("#ffffff").text("AutoServe", M + 58, 38, { lineBreak: false });
  doc.font("Helvetica").fontSize(9.5).fillColor("#b8bdd1").text("Vehicle Service Management", M + 58, 63, { lineBreak: false });

  doc.font("Helvetica-Bold").fontSize(28).fillColor("#ffffff")
    .text("INVOICE", M, 34, { width: W, align: "right", characterSpacing: 2, lineBreak: false });
  doc.font("Helvetica-Bold").fontSize(11).fillColor("#ff8da1")
    .text(data.invoice_number, M, 70, { width: W, align: "right", lineBreak: false });

  // ── Meta strip ────────────────────────────────────────────
  let y = 136;
  const colW = W / 4;
  [
    ["Invoice No.", data.invoice_number],
    ["Invoice Date", fmtDate(data.invoice_date)],
    ["Booking ID", "BK" + String(data.booking_id).padStart(3, "0")],
  ].forEach(([k, v], i) => {
    label(doc, k, M + colW * i, y);
    value(doc, v, M + colW * i, y + 13);
  });

  label(doc, "Status", M + colW * 3, y);
  doc.roundedRect(M + colW * 3, y + 11, 86, 20, 10).fill("#d1fae5");
  doc.font("Helvetica-Bold").fontSize(8.5).fillColor(GREEN)
    .text("COMPLETED", M + colW * 3, y + 17, { width: 86, align: "center", lineBreak: false, characterSpacing: 0.3 });

  // ── Billed to / Vehicle cards ─────────────────────────────
  y = 196;
  const cardW = (W - 16) / 2;
  const cardH = 92;

  const card = (x, title, lines) => {
    doc.roundedRect(x, y, cardW, cardH, 8).fill(SOFT);
    doc.rect(x, y + 10, 3, cardH - 20).fill(BRAND);
    label(doc, title, x + 16, y + 14);
    doc.font("Helvetica-Bold").fontSize(12.5).fillColor(TEXT)
      .text(lines[0], x + 16, y + 30, { width: cardW - 30, lineBreak: false, ellipsis: true });
    doc.font("Helvetica").fontSize(9.5).fillColor(MUTED);
    lines.slice(1).forEach((l, i) =>
      doc.text(l, x + 16, y + 50 + i * 15, { width: cardW - 30, lineBreak: false, ellipsis: true }));
  };

  card(M, "Billed To", [
    data.customer_name || "Customer",
    data.customer_email || "",
    data.customer_phone ? "Phone: " + data.customer_phone : "",
  ].filter((l, i) => i === 0 || l));

  card(M + cardW + 16, "Vehicle", [
    `${data.make} ${data.model}`,
    "Reg. No: " + data.reg_no,
  ]);

  // ── Service details ───────────────────────────────────────
  y = 312;
  doc.font("Helvetica-Bold").fontSize(11).fillColor(NAVY).text("Service Details", M, y, { lineBreak: false });
  doc.moveTo(M, y + 17).lineTo(M + W, y + 17).strokeColor(LINE).lineWidth(1).stroke();

  y += 28;
  const tech = data.technician_name
    ? data.technician_name + (data.technician_specialization ? ` (${data.technician_specialization})` : "")
    : "Not assigned";
  field(doc, "Service", data.service_type, M, y, 150);
  field(doc, "Date", fmtDate(data.booking_date), M + 165, y, 100);
  field(doc, "Time Slot", data.time_slot, M + 280, y, 90);
  field(doc, "Technician", tech, M + 385, y, W - 385);

  // ── Charges table ─────────────────────────────────────────
  y = 408;
  const cDesc = M + 14, cQty = M + 300, cRate = M + 345, cAmt = M + 345;
  doc.roundedRect(M, y, W, 28, 6).fill(NAVY);
  doc.font("Helvetica-Bold").fontSize(8.5).fillColor("#ffffff");
  doc.text("DESCRIPTION", cDesc, y + 10, { lineBreak: false, characterSpacing: 0.6 });
  doc.text("QTY", cQty, y + 10, { width: 40, align: "center", lineBreak: false, characterSpacing: 0.6 });
  doc.text("AMOUNT (Rs.)", cAmt, y + 10, { width: W - 345 - 14, align: "right", lineBreak: false, characterSpacing: 0.6 });

  y += 28;
  const rowH = 46;
  doc.rect(M, y, W, rowH).fill("#ffffff");
  doc.font("Helvetica-Bold").fontSize(11).fillColor(TEXT)
    .text(data.service_type, cDesc, y + 9, { width: 270, lineBreak: false, ellipsis: true });
  doc.font("Helvetica").fontSize(8.5).fillColor(MUTED)
    .text(`Service charges for ${data.make} ${data.model} (${data.reg_no})`, cDesc, y + 26, { width: 270, lineBreak: false, ellipsis: true });
  doc.font("Helvetica").fontSize(10.5).fillColor(TEXT)
    .text("1", cQty, y + 16, { width: 40, align: "center", lineBreak: false });
  doc.font("Helvetica-Bold").fontSize(10.5).fillColor(TEXT)
    .text(money(amount), cAmt, y + 16, { width: W - 345 - 14, align: "right", lineBreak: false });
  doc.moveTo(M, y + rowH).lineTo(M + W, y + rowH).strokeColor(LINE).lineWidth(1).stroke();

  // ── Totals ────────────────────────────────────────────────
  y += rowH + 14;
  const tx = M + 300, tw = W - 300;
  doc.font("Helvetica").fontSize(10).fillColor(MUTED).text("Subtotal", tx, y, { lineBreak: false });
  doc.font("Helvetica").fontSize(10).fillColor(TEXT).text(money(amount), tx, y, { width: tw - 14, align: "right", lineBreak: false });

  y += 24;
  doc.roundedRect(tx - 10, y, tw + 10, 38, 8).fill(BRAND);
  doc.font("Helvetica-Bold").fontSize(10).fillColor("#ffffff")
    .text("TOTAL AMOUNT", tx + 4, y + 14, { lineBreak: false, characterSpacing: 0.5 });
  doc.font("Helvetica-Bold").fontSize(15).fillColor("#ffffff")
    .text("Rs. " + money(amount), tx, y + 11, { width: tw - 14, align: "right", lineBreak: false });

  // Amount in words (left of totals)
  label(doc, "Amount in words", M, y - 24);
  doc.font("Helvetica-Oblique").fontSize(9.5).fillColor(TEXT)
    .text(amountInWords(amount), M, y - 11, { width: 270, height: 40 });

  // ── Notes ─────────────────────────────────────────────────
  y += 64;
  if (data.notes) {
    doc.roundedRect(M, y, W, 62, 8).fill(SOFT);
    label(doc, "Service Notes", M + 16, y + 12);
    doc.font("Helvetica").fontSize(9.5).fillColor(TEXT)
      .text(data.notes, M + 16, y + 27, { width: W - 32, height: 28, ellipsis: true });
  }

  // ── Footer ────────────────────────────────────────────────
  const fy = 770;
  doc.moveTo(M, fy).lineTo(M + W, fy).strokeColor(LINE).lineWidth(1).stroke();
  doc.font("Helvetica-Bold").fontSize(11).fillColor(NAVY)
    .text("Thank you for choosing AutoServe!", M, fy + 14, { width: W, align: "center", lineBreak: false });
  doc.font("Helvetica").fontSize(8.5).fillColor(MUTED)
    .text("This is a computer-generated invoice and does not require a signature.", M, fy + 31, { width: W, align: "center", lineBreak: false });
}

module.exports = { renderInvoice, amountInWords };

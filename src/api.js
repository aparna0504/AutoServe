// All HTTP calls to the backend (http://localhost:5001) go through here.
const BASE = import.meta.env.VITE_API_BASE || "http://localhost:5001/api";

const getToken = () => localStorage.getItem("vsms_token");

async function request(path, options = {}) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = "Bearer " + token;

  let res;
  try {
    res = await fetch(BASE + path, { headers, ...options });
  } catch {
    throw new Error("Cannot reach the server. Please check that the backend is running.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

const send = (method, body) => ({ method, body: JSON.stringify(body) });

export const api = {
  // Auth
  resetPassword: (b) => request("/auth/reset-password", send("POST", b)),
  changePassword: (b) => request("/profile/password", send("PUT", b)),
  login: (b) => request("/auth/login", send("POST", b)),
  register: (b) => request("/auth/register", send("POST", b)),

  // Stats
  customerStats: () => request("/stats/customer"),
  adminStats: () => request("/stats/admin"),

  // Vehicles
  getVehicles: () => request("/vehicles"),
  addVehicle: (b) => request("/vehicles", send("POST", b)),
  updateVehicle: (id, b) => request(`/vehicles/${id}`, send("PUT", b)),
  deleteVehicle: (id) => request(`/vehicles/${id}`, { method: "DELETE" }),

  // Bookings
  getBookings: () => request("/bookings"),
  createBooking: (b) => request("/bookings", send("POST", b)),
  updateStatus: (id, status, total_amount = null) =>
    request(`/bookings/${id}/status`, send("PUT", { status, total_amount })),

  cancelBooking: (id) => request(`/bookings/${id}/cancel`, { method: "PUT" }),
  rescheduleBooking: (id, b) => request(`/bookings/${id}/reschedule`, send("PUT", b)),

  // Profile
  getProfile: () => request("/profile"),
  updateProfile: (b) => request("/profile", send("PUT", b)),

  // Customers
  getCustomers: () => request("/customers"),
  deleteCustomer: (id) => request(`/customers/${id}`, { method: "DELETE" }),

  // Technicians
  getTechnicians: () => request("/technicians"),
  createTechnician: (b) => request("/technicians", send("POST", b)),
  deleteTechnician: (id) => request(`/technicians/${id}`, { method: "DELETE" }),

  // Feedback
  submitFeedback: (b) => request("/feedback", send("POST", b)),
  getMyFeedback: () => request("/feedback/my"),
  getAllFeedback: () => request("/feedback"),
  getFeedbackReport: () => request("/feedback/report"),

  // Invoices
  createInvoice: (b) => request("/invoices", send("POST", b)),
  getInvoice: (bookingId) => request(`/invoices/${bookingId}`),
  downloadInvoice: async (bookingId) => {
    const res = await fetch(`${BASE}/invoices/${bookingId}/pdf`, {
      headers: { Authorization: "Bearer " + getToken() },
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.message || "Failed to download invoice");
    }
    const url = URL.createObjectURL(await res.blob());
    const a = document.createElement("a");
    a.href = url;
    a.download = `Invoice-BK${bookingId}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  },
};

// Full URL for an uploaded vehicle photo (the backend serves /uploads)
export const imageUrl = (path) => (path ? BASE.replace(/\/api$/, "") + path : null);

export const SLOTS = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];
export const today = () => new Date().toISOString().split("T")[0];
export const bookingRef = (id) => "BK" + String(id).padStart(3, "0");
export const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const dateOnly = (d) => (d ? String(d).slice(0, 10) : "");

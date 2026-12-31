// // // ─────────────────────────────────────────────────────────────
// // //  api.js  –  All HTTP calls to the backend go through here
// // //  Backend must be running on http://localhost:5000
// // // ─────────────────────────────────────────────────────────────

// // const BASE = "http://localhost:5001/api";

// // function getToken() {
// //   return localStorage.getItem("vsms_token");
// // }

// // async function request(path, options = {}) {
// //   const headers = { "Content-Type": "application/json" };
// //   const token = getToken();
// //   if (token) headers["Authorization"] = "Bearer " + token;

// //   const res  = await fetch(BASE + path, { headers, ...options });
// //   const data = await res.json();

// //   if (!res.ok) throw new Error(data.message || "Request failed");
// //   return data;
// // }

// // export const api = {
// //   // ── Auth ──────────────────────────────────────────────────
// //   login:    (body) => request("/auth/login",    { method: "POST", body: JSON.stringify(body) }),
// //   register: (body) => request("/auth/register", { method: "POST", body: JSON.stringify(body) }),

// //   // ── Stats ─────────────────────────────────────────────────
// //   customerStats: ()  => request("/stats/customer"),
// //   adminStats:    ()  => request("/stats/admin"),

// //   // ── Vehicles ──────────────────────────────────────────────
// //   getVehicles:   ()       => request("/vehicles"),
// //   addVehicle:    (body)   => request("/vehicles",       { method: "POST",   body: JSON.stringify(body) }),
// //   updateVehicle: (id, b)  => request(`/vehicles/${id}`, { method: "PUT",    body: JSON.stringify(b)    }),
// //   deleteVehicle: (id)     => request(`/vehicles/${id}`, { method: "DELETE" }),

// //   // ── Bookings ──────────────────────────────────────────────
// //   getBookings:   ()            => request("/bookings"),
// //   createBooking: (body)        => request("/bookings",               { method: "POST", body: JSON.stringify(body)     }),
// //   updateStatus:  (id, status)  => request(`/bookings/${id}/status`,  { method: "PUT",  body: JSON.stringify({ status }) }),

// //   // ── Customers (admin) ─────────────────────────────────────
// //   getCustomers:   ()   => request("/customers"),
// //   deleteCustomer: (id) => request(`/customers/${id}`, { method: "DELETE" }),

// // // ── Technicians ─────────────────────────────────────

// // getTechnicians: () =>request("/technicians"),
// // createTechnician: (body) =>request("/technicians", {method: "POST",body: JSON.stringify(body)}),
// // deleteTechnician: (id) =>request(`/technicians/${id}`, {method: "DELETE"}),

// //   // ── Feedback / Ratings ─────────────────────────────────────
// //   submitFeedback: (body) => request("/feedback",        { method: "POST", body: JSON.stringify(body) }),
// //   getAllFeedback: ()     => request("/feedback"),
// //   getFeedbackReport: ()  => request("/feedback/report"),

// // };

// // ─────────────────────────────────────────────────────────────
// // api.js – All HTTP calls to the backend go through here
// // Backend: http://localhost:5001
// // ─────────────────────────────────────────────────────────────

// const BASE = "http://localhost:5001/api";

// function getToken() {
//   return localStorage.getItem("vsms_token");
// }

// async function request(path, options = {}) {
//   const headers = {
//     "Content-Type": "application/json"
//   };

//   const token = getToken();

//   if (token) {
//     headers["Authorization"] = "Bearer " + token;
//   }

//   const res = await fetch(BASE + path, {
//     headers,
//     ...options
//   });

//   const data = await res.json();

//   if (!res.ok) {
//     throw new Error(data.message || "Request failed");
//   }

//   return data;
// }

// export const api = {

//   // ─────────────────────────────────────────────────────────
//   // AUTH
//   // ─────────────────────────────────────────────────────────

//   login: (body) =>
//     request("/auth/login", {
//       method: "POST",
//       body: JSON.stringify(body)
//     }),

//   register: (body) =>
//     request("/auth/register", {
//       method: "POST",
//       body: JSON.stringify(body)
//     }),


//   // ─────────────────────────────────────────────────────────
//   // STATS
//   // ─────────────────────────────────────────────────────────

//   customerStats: () =>
//     request("/stats/customer"),

//   adminStats: () =>
//     request("/stats/admin"),


//   // ─────────────────────────────────────────────────────────
//   // VEHICLES
//   // ─────────────────────────────────────────────────────────

//   getVehicles: () =>
//     request("/vehicles"),

//   addVehicle: (body) =>
//     request("/vehicles", {
//       method: "POST",
//       body: JSON.stringify(body)
//     }),

//   updateVehicle: (id, body) =>
//     request(`/vehicles/${id}`, {
//       method: "PUT",
//       body: JSON.stringify(body)
//     }),

//   deleteVehicle: (id) =>
//     request(`/vehicles/${id}`, {
//       method: "DELETE"
//     }),


//   // ─────────────────────────────────────────────────────────
//   // BOOKINGS
//   // ─────────────────────────────────────────────────────────

//   getBookings: () =>
//     request("/bookings"),

//   createBooking: (body) =>
//     request("/bookings", {
//       method: "POST",
//       body: JSON.stringify(body)
//     }),

//   updateStatus: (id, status) =>
//     request(`/bookings/${id}/status`, {
//       method: "PUT",
//       body: JSON.stringify({
//         status
//       })
//     }),


//   // ─────────────────────────────────────────────────────────
//   // CUSTOMERS
//   // ─────────────────────────────────────────────────────────

//   getCustomers: () =>
//     request("/customers"),

//   deleteCustomer: (id) =>
//     request(`/customers/${id}`, {
//       method: "DELETE"
//     }),


//   // ─────────────────────────────────────────────────────────
//   // TECHNICIANS
//   // ─────────────────────────────────────────────────────────

//   // Customer/Admin can get technicians
//   getTechnicians: () =>
//     request("/technicians"),

//   // Admin creates technician
//   createTechnician: (body) =>
//     request("/technicians", {
//       method: "POST",
//       body: JSON.stringify(body)
//     }),

//   // Admin deletes technician
//   deleteTechnician: (id) =>
//     request(`/technicians/${id}`, {
//       method: "DELETE"
//     }),


//   // ─────────────────────────────────────────────────────────
//   // FEEDBACK / RATINGS
//   // ─────────────────────────────────────────────────────────

//   submitFeedback: (body) =>
//     request("/feedback", {
//       method: "POST",
//       body: JSON.stringify(body)
//     }),

//   getMyFeedback: () =>
//     request("/feedback/my"),

//   getAllFeedback: () =>
//     request("/feedback"),

//   getFeedbackReport: () =>
//     request("/feedback/report")
  
// };

// ─────────────────────────────────────────────────────────────
// api.js – All HTTP calls to the backend go through here
// Backend: http://localhost:5001
// ─────────────────────────────────────────────────────────────

const BASE = "http://localhost:5001/api";

function getToken() {
  return localStorage.getItem("vsms_token");
}

async function request(path, options = {}) {
  const headers = {
    "Content-Type": "application/json"
  };

  const token = getToken();

  if (token) {
    headers["Authorization"] = "Bearer " + token;
  }

  const res = await fetch(BASE + path, {
    headers,
    ...options
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

export const api = {

  // ─────────────────────────────────────────────────────────
  // AUTH
  // ─────────────────────────────────────────────────────────

  login: (body) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify(body)
    }),

  register: (body) =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify(body)
    }),


  // ─────────────────────────────────────────────────────────
  // STATS
  // ─────────────────────────────────────────────────────────

  customerStats: () =>
    request("/stats/customer"),

  adminStats: () =>
    request("/stats/admin"),


  // ─────────────────────────────────────────────────────────
  // VEHICLES
  // ─────────────────────────────────────────────────────────

  getVehicles: () =>
    request("/vehicles"),

  addVehicle: (body) =>
    request("/vehicles", {
      method: "POST",
      body: JSON.stringify(body)
    }),

  updateVehicle: (id, body) =>
    request(`/vehicles/${id}`, {
      method: "PUT",
      body: JSON.stringify(body)
    }),

  deleteVehicle: (id) =>
    request(`/vehicles/${id}`, {
      method: "DELETE"
    }),


  // ─────────────────────────────────────────────────────────
  // BOOKINGS
  // ─────────────────────────────────────────────────────────

  getBookings: () =>
    request("/bookings"),

  createBooking: (body) =>
    request("/bookings", {
      method: "POST",
      body: JSON.stringify(body)
    }),

  updateStatus: (id, status, total_amount = null) =>
    request(`/bookings/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({
        status,
        total_amount
      })
    }),


  // ─────────────────────────────────────────────────────────
  // CUSTOMERS
  // ─────────────────────────────────────────────────────────

  getCustomers: () =>
    request("/customers"),

  deleteCustomer: (id) =>
    request(`/customers/${id}`, {
      method: "DELETE"
    }),


  // ─────────────────────────────────────────────────────────
  // TECHNICIANS
  // ─────────────────────────────────────────────────────────

  getTechnicians: () =>
    request("/technicians"),

  createTechnician: (body) =>
    request("/technicians", {
      method: "POST",
      body: JSON.stringify(body)
    }),

  deleteTechnician: (id) =>
    request(`/technicians/${id}`, {
      method: "DELETE"
    }),


  // ─────────────────────────────────────────────────────────
  // FEEDBACK / RATINGS
  // ─────────────────────────────────────────────────────────

  submitFeedback: (body) =>
    request("/feedback", {
      method: "POST",
      body: JSON.stringify(body)
    }),

  getMyFeedback: () =>
    request("/feedback/my"),

  getAllFeedback: () =>
    request("/feedback"),

  getFeedbackReport: () =>
    request("/feedback/report"),


  // ─────────────────────────────────────────────────────────
  // INVOICES
  // ─────────────────────────────────────────────────────────

  createInvoice: (body) =>
    request("/invoices", {
      method: "POST",
      body: JSON.stringify(body)
    }),

  getInvoice: (bookingId) =>
    request(`/invoices/${bookingId}`),

  downloadInvoice: async (bookingId) => {

    const token =
      localStorage.getItem("vsms_token");

    const response = await fetch(
      `${BASE}/invoices/${bookingId}/pdf`,
      {
        headers: {
          Authorization:
            "Bearer " + token
        }
      }
    );


    if (!response.ok) {

      const data =
        await response.json();

      throw new Error(
        data.message ||
        "Failed to download invoice"
      );
    }


    const blob =
      await response.blob();


    const url =
      window.URL.createObjectURL(blob);


    const link =
      document.createElement("a");


    link.href = url;


    link.download =
      `Invoice-BK${bookingId}.pdf`;


    document.body.appendChild(link);


    link.click();


    link.remove();


    window.URL.revokeObjectURL(url);
  }

};
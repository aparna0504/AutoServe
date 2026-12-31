// import React, { useEffect, useState } from "react";
// import { api } from "../../api";
// import "../Shared.css";

// const STATUS_OPTIONS = ["Pending", "In Progress", "Completed"];
// const STATUS_STYLE = {
//   Completed: { background: "#d1fae5", color: "#065f46" },
//   "In Progress": { background: "#dbeafe", color: "#1e40af" },
//   Pending: { background: "#fef9c3", color: "#92400e" },
// };

// export default function ManageBookings() {
//   const [bookings, setBookings] = useState([]);
//   const [filter, setFilter] = useState("All");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     load();
//   }, []);

//   async function load() {
//     try {
//       setBookings(await api.getBookings());
//     } catch {
//       setError("Could not load bookings.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   const handleStatusChange = async (id, newStatus) => {
//     try {
//       await api.updateStatus(id, newStatus);
//       setBookings(
//         bookings.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
//       );
//     } catch (err) {
//       setError("Failed to update: " + err.message);
//     }
//   };

//   const filtered =
//     filter === "All" ? bookings : bookings.filter((b) => b.status === filter);

//   return (
//     <div className="page-container">
//       <div className="page-header">
//         <div>
//           <h1>Manage Bookings 📋</h1>
//           <p>Update service statuses and track all appointments.</p>
//         </div>
//         <span style={{ fontSize: 14, color: "#888" }}>
//           {bookings.length} total booking{bookings.length !== 1 ? "s" : ""}
//         </span>
//       </div>

//       {error && <div className="error-banner">⚠️ {error}</div>}

//       <div className="filter-tabs">
//         {["All", "Pending", "In Progress", "Completed"].map((f) => (
//           <button
//             key={f}
//             className={`filter-tab ${filter === f ? "active" : ""}`}
//             onClick={() => setFilter(f)}
//           >
//             {f} (
//             {f === "All"
//               ? bookings.length
//               : bookings.filter((b) => b.status === f).length}
//             )
//           </button>
//         ))}
//       </div>

//       {loading ? (
//         <div className="loading-msg">Loading bookings…</div>
//       ) : (
//         <div className="table-wrapper">
//           <table className="data-table">
//             <thead>
//               <tr>
//                 <th>Booking ID</th>
//                 <th>Customer</th>
//                 <th>Vehicle</th>
//                 <th>Service</th>
//                 <th>Date</th>
//                 <th>Current Status</th>
//                 <th>Change Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filtered.map((b) => (
//                 <tr key={b.id}>
//                   <td>
//                     <strong>BK{String(b.id).padStart(3, "0")}</strong>
//                   </td>
//                   <td>{b.customer_name}</td>
//                   <td>
//                     {b.reg_no} – {b.make} {b.model}
//                   </td>
//                   <td>{b.service_type}</td>
//                   <td>{b.booking_date?.slice(0, 10)}</td>
//                   <td>
//                     <span
//                       className="status-badge"
//                       style={STATUS_STYLE[b.status]}
//                     >
//                       {b.status}
//                     </span>
//                   </td>
//                   <td>
//                     <select
//                       className="status-select"
//                       value={b.status}
//                       onChange={(e) => handleStatusChange(b.id, e.target.value)}
//                     >
//                       {STATUS_OPTIONS.map((s) => (
//                         <option key={s}>{s}</option>
//                       ))}
//                     </select>
//                   </td>
//                 </tr>
//               ))}
//               {filtered.length === 0 && (
//                 <tr>
//                   <td colSpan={7} className="empty-msg">
//                     No bookings found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { api } from "../../api";
import "../Shared.css";

const STATUS_OPTIONS = ["Pending", "In Progress", "Completed"];

const STATUS_STYLE = {
  Completed: {
    background: "#d1fae5",
    color: "#065f46",
  },
  "In Progress": {
    background: "#dbeafe",
    color: "#1e40af",
  },
  Pending: {
    background: "#fef9c3",
    color: "#92400e",
  },
};

export default function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Store amount for each booking
  const [amounts, setAmounts] = useState({});

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const data = await api.getBookings();

      setBookings(data);

      // Load existing amounts from database
      const savedAmounts = {};

      data.forEach((booking) => {
        savedAmounts[booking.id] = booking.total_amount || "";
      });

      setAmounts(savedAmounts);
    } catch (err) {
      console.error(err);
      setError("Could not load bookings.");
    } finally {
      setLoading(false);
    }
  }

  // ============================================================
  // Handle amount textbox
  // ============================================================

  const handleAmountChange = (id, value) => {
    // Allow only numbers and decimal
    if (!/^\d*\.?\d*$/.test(value)) {
      return;
    }

    setAmounts((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // ============================================================
  // Handle status change
  // ============================================================

  const handleStatusChange = async (id, newStatus) => {
    try {
      const booking = bookings.find((b) => b.id === id);
  
      if (!booking) {
        return;
      }
  
      // ========================================================
      // COMPLETE BOOKING
      // ========================================================
  
      if (newStatus === "Completed") {
  
        const amount = amounts[id];
  
        // Check amount
        if (
          amount === undefined ||
          amount === "" ||
          Number(amount) <= 0
        ) {
          setError(
            "Please enter the total service amount before completing the booking."
          );
  
          return;
        }
  
        // Convert textbox value to number
        const totalAmount = Number(amount);
  
        // Send status + amount to backend
        await api.updateStatus(
          id,
          newStatus,
          totalAmount
        );
  
        // Update frontend
        setBookings((prev) =>
          prev.map((b) =>
            b.id === id
              ? {
                  ...b,
                  status: newStatus,
                  total_amount: totalAmount
                }
              : b
          )
        );
  
      }
  
      // ========================================================
      // PENDING / IN PROGRESS
      // ========================================================
  
      else {
  
        await api.updateStatus(
          id,
          newStatus
        );
  
        setBookings((prev) =>
          prev.map((b) =>
            b.id === id
              ? {
                  ...b,
                  status: newStatus
                }
              : b
          )
        );
      }
  
      setError("");
  
    } catch (err) {
  
      console.error("Status update error:", err);
  
      setError(
        "Failed to update: " +
        (err.message || "Unknown error")
      );
    }
  };

  const filtered =
    filter === "All" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="page-container">
      {/* ======================================================
          HEADER
      ====================================================== */}

      <div className="page-header">
        <div>
          <h1>Manage Bookings 📋</h1>

          <p>Update service statuses and track all appointments.</p>
        </div>

        <span
          style={{
            fontSize: 14,
            color: "#888",
          }}
        >
          {bookings.length} total booking
          {bookings.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* ======================================================
          ERROR
      ====================================================== */}

      {error && <div className="error-banner">⚠️ {error}</div>}

      {/* ======================================================
          FILTER TABS
      ====================================================== */}

      <div className="filter-tabs">
        {["All", "Pending", "In Progress", "Completed"].map((f) => (
          <button
            key={f}
            className={`filter-tab ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f} (
            {f === "All"
              ? bookings.length
              : bookings.filter((b) => b.status === f).length}
            )
          </button>
        ))}
      </div>

      {/* ======================================================
          BOOKINGS TABLE
      ====================================================== */}

      {loading ? (
        <div className="loading-msg">Loading bookings…</div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Booking ID</th>

                <th>Customer</th>

                <th>Vehicle</th>

                <th>Service</th>

                <th>Date</th>

                <th>Amount (₹)</th>

                <th>Current Status</th>

                <th>Change Status</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((b) => (
                <tr key={b.id}>
                  {/* Booking ID */}
                  <td>
                    <strong>
                      BK
                      {String(b.id).padStart(3, "0")}
                    </strong>
                  </td>

                  {/* Customer */}
                  <td>{b.customer_name}</td>

                  {/* Vehicle */}
                  <td>
                    {b.reg_no} – {b.make} {b.model}
                  </td>

                  {/* Service */}
                  <td>{b.service_type}</td>

                  {/* Date */}
                  <td>{b.booking_date?.slice(0, 10)}</td>

                  {/* =================================================
                      AMOUNT
                  ================================================= */}

                  <td>
                    {b.status === "Completed" ? (
                      <strong>₹{Number(b.total_amount || 0).toFixed(2)}</strong>
                    ) : (
                      <input
                        type="text"
                        inputMode="decimal"
                        placeholder="Enter amount"
                        value={amounts[b.id] || ""}
                        onChange={(e) =>
                          handleAmountChange(b.id, e.target.value)
                        }
                        style={{
                          width: "110px",
                          padding: "7px 8px",
                          border: "1px solid #ccc",
                          borderRadius: "5px",
                          fontSize: "14px",
                        }}
                      />
                    )}
                  </td>

                  {/* Current Status */}
                  <td>
                    <span
                      className="status-badge"
                      style={STATUS_STYLE[b.status]}
                    >
                      {b.status}
                    </span>
                  </td>

                  {/* =================================================
                      CHANGE STATUS
                  ================================================= */}

                  <td>
                    <select
                      className="status-select"
                      value={b.status}
                      onChange={(e) => handleStatusChange(b.id, e.target.value)}
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="empty-msg">
                    No bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// // import React, { useEffect, useState } from "react";
// // import { api } from "../../api";
// // import "../Shared.css";
// // import FeedbackForm from "../../components/FeedbackForm";

// // const STATUS_STYLE = {
// //   "Completed":   { background: "#d1fae5", color: "#065f46" },
// //   "In Progress": { background: "#dbeafe", color: "#1e40af" },
// //   "Pending":     { background: "#fef9c3", color: "#92400e" },
// // };

// // export default function ServiceHistory() {
// //   const [bookings, setBookings] = useState([]);
// //   const [filter, setFilter]     = useState("All");
// //   const [loading, setLoading]   = useState(true);
// //   const [error, setError]       = useState("");

// //   useEffect(() => {
// //     api.getBookings()
// //       .then(setBookings)
// //       .catch(() => setError("Could not load service history."))
// //       .finally(() => setLoading(false));
// //   }, []);

// //   const filtered = filter === "All" ? bookings : bookings.filter((b) => b.status === filter);

// //   return (
// //     <div className="page-container">
// //       <div className="page-header">
// //         <div>
// //           <h1>Service History 📄</h1>
// //           <p>All your past and current service bookings.</p>
// //         </div>
// //       </div>

// //       {error && <div className="error-banner">⚠️ {error}</div>}

// //       <div className="filter-tabs">
// //         {["All", "Pending", "In Progress", "Completed"].map((f) => (
// //           <button key={f} className={`filter-tab ${filter === f ? "active" : ""}`}
// //             onClick={() => setFilter(f)}>
// //             {f} ({f === "All" ? bookings.length : bookings.filter(b => b.status === f).length})
// //           </button>
// //         ))}
// //       </div>

// //       {loading ? <div className="loading-msg">Loading history…</div> : (
// //         <div className="table-wrapper">
// //           <table className="data-table">
// //             <thead>
// //               <tr>
// //                 <th>Booking ID</th><th>Vehicle</th><th>Service</th>
// //                 <th>Date</th><th>Time Slot</th><th>Status</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {filtered.map((b) => (
// //                 <tr key={b.id}>
// //                   <td><strong>BK{String(b.id).padStart(3,"0")}</strong></td>
// //                   <td>{b.reg_no} – {b.make} {b.model}</td>
// //                   <td>{b.service_type}</td>
// //                   <td>{b.booking_date?.slice(0,10)}</td>
// //                   <td>{b.time_slot}</td>
// //                   <td><span className="status-badge" style={STATUS_STYLE[b.status]}>{b.status}</span></td>
// //                 </tr>
// //               ))}
// //               {filtered.length === 0 &&
// //                 <tr><td colSpan={6} className="empty-msg">No records found.</td></tr>}
// //             </tbody>
// //           </table>
// //         </div>
// //       )}
// //     </div>
// //   );
// //   {filtered.map((b) => (
// //     <React.Fragment key={b.id}>
// //       <tr>
// //         <td>
// //           <strong>
// //             BK{String(b.id).padStart(3, "0")}
// //           </strong>
// //         </td>
  
// //         <td>
// //           {b.reg_no} – {b.make} {b.model}
// //         </td>
  
// //         <td>{b.service_type}</td>
  
// //         <td>{b.booking_date?.slice(0, 10)}</td>
  
// //         <td>{b.time_slot}</td>
  
// //         <td>
// //           <span
// //             className="status-badge"
// //             style={STATUS_STYLE[b.status]}
// //           >
// //             {b.status}
// //           </span>
  
// //           {b.status === "Completed" && (
// //             <button
// //               onClick={() => setFeedbackBooking(b)}
// //               style={{
// //                 marginLeft: "10px",
// //                 padding: "5px 8px",
// //                 cursor: "pointer"
// //               }}
// //             >
// //               ⭐ Rate
// //             </button>
// //           )}
// //         </td>
// //       </tr>
  
// //       {feedbackBooking?.id === b.id && (
// //         <tr>
// //           <td colSpan="6">
// //             <FeedbackForm
// //               booking={b}
// //               onSubmitted={() => {
// //                 setFeedbackBooking(null);
// //               }}
// //             />
// //           </td>
// //         </tr>
// //       )}
// //     </React.Fragment>
// //   ))}
// // }

// // // import React, { useEffect, useState } from "react";
// // // import { api } from "../../api";
// // // import "../Shared.css";

// // // const STATUS_STYLE = {
// // //   "Completed":   { background: "#d1fae5", color: "#065f46" },
// // //   "In Progress": { background: "#dbeafe", color: "#1e40af" },
// // //   "Pending":     { background: "#fef9c3", color: "#92400e" },
// // // };

// // // function StarRow({ value, onChange, hovered, onHover }) {
// // //   return (
// // //     <div className="star-row">
// // //       {[1, 2, 3, 4, 5].map((star) => (
// // //         <span
// // //           key={star}
// // //           className={`star ${star <= (hovered || value) ? "filled" : ""}`}
// // //           onClick={() => onChange(star)}
// // //           onMouseEnter={() => onHover(star)}
// // //           onMouseLeave={() => onHover(0)}
// // //         >
// // //           &#9733;
// // //         </span>
// // //       ))}
// // //     </div>
// // //   );
// // // }

// // // function RateForm({ booking, onDone }) {
// // //   const [rating, setRating]   = useState(0);
// // //   const [hovered, setHovered] = useState(0);
// // //   const [comment, setComment] = useState("");
// // //   const [saving, setSaving]   = useState(false);
// // //   const [error, setError]     = useState("");

// // //   const submit = async () => {
// // //     if (rating === 0) { setError("Pick a star rating first."); return; }
// // //     setSaving(true);
// // //     setError("");
// // //     try {
// // //       await api.submitFeedback({ booking_id: booking.id, rating, comment });
// // //       onDone({ my_rating: rating, my_comment: comment });
// // //     } catch (err) {
// // //       setError(err.message);
// // //     } finally {
// // //       setSaving(false);
// // //     }
// // //   };

// // //   return (
// // //     <div className="rate-form">
// // //       <StarRow value={rating} hovered={hovered} onChange={setRating} onHover={setHovered} />
// // //       <input
// // //         className="rate-comment-input"
// // //         placeholder="Comment (optional)"
// // //         value={comment}
// // //         onChange={(e) => setComment(e.target.value)}
// // //       />
// // //       <button className="rate-submit-btn" onClick={submit} disabled={saving}>
// // //         {saving ? "Saving…" : "Submit"}
// // //       </button>
// // //       {error && <p className="auth-error" style={{ margin: "4px 0 0" }}>{error}</p>}
// // //     </div>
// // //   );
// // // }

// // // export default function ServiceHistory() {
// // //   const [bookings, setBookings] = useState([]);
// // //   const [filter, setFilter]     = useState("All");
// // //   const [loading, setLoading]   = useState(true);
// // //   const [error, setError]       = useState("");
// // //   const [ratingId, setRatingId] = useState(null); // booking currently showing the rate form

// // //   useEffect(() => {
// // //     api.getBookings()
// // //       .then(setBookings)
// // //       .catch(() => setError("Could not load service history."))
// // //       .finally(() => setLoading(false));
// // //   }, []);

// // //   const filtered = filter === "All" ? bookings : bookings.filter((b) => b.status === filter);

// // //   const handleRated = (bookingId, result) => {
// // //     setBookings(bookings.map((b) => b.id === bookingId ? { ...b, ...result } : b));
// // //     setRatingId(null);
// // //   };

// // //   return (
// // //     <div className="page-container">
// // //       <div className="page-header">
// // //         <div>
// // //           <h1>Service History 📄</h1>
// // //           <p>All your past and current service bookings.</p>
// // //         </div>
// // //       </div>

// // //       {error && <div className="error-banner">⚠️ {error}</div>}

// // //       <div className="filter-tabs">
// // //         {["All", "Pending", "In Progress", "Completed"].map((f) => (
// // //           <button key={f} className={`filter-tab ${filter === f ? "active" : ""}`}
// // //             onClick={() => setFilter(f)}>
// // //             {f} ({f === "All" ? bookings.length : bookings.filter(b => b.status === f).length})
// // //           </button>
// // //         ))}
// // //       </div>

// // //       {loading ? <div className="loading-msg">Loading history…</div> : (
// // //         <div className="table-wrapper">
// // //           <table className="data-table">
// // //             <thead>
// // //               <tr>
// // //                 <th>Booking ID</th><th>Vehicle</th><th>Service</th>
// // //                 <th>Date</th><th>Time Slot</th><th>Status</th><th>Your Rating</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {filtered.map((b) => (
// // //                 <tr key={b.id}>
// // //                   <td><strong>BK{String(b.id).padStart(3,"0")}</strong></td>
// // //                   <td>{b.reg_no} – {b.make} {b.model}</td>
// // //                   <td>{b.service_type}</td>
// // //                   <td>{b.booking_date?.slice(0,10)}</td>
// // //                   <td>{b.time_slot}</td>
// // //                   <td><span className="status-badge" style={STATUS_STYLE[b.status]}>{b.status}</span></td>
// // //                   <td>
// // //                     {b.status !== "Completed" ? (
// // //                       <span className="muted-text">—</span>
// // //                     ) : b.my_rating ? (
// // //                       <span className="star-display">
// // //                         {"★".repeat(b.my_rating)}{"☆".repeat(5 - b.my_rating)}
// // //                       </span>
// // //                     ) : ratingId === b.id ? (
// // //                       <RateForm booking={b} onDone={(result) => handleRated(b.id, result)} />
// // //                     ) : (
// // //                       <button className="rate-link-btn" onClick={() => setRatingId(b.id)}>
// // //                         Rate service
// // //                       </button>
// // //                     )}
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //               {filtered.length === 0 &&
// // //                 <tr><td colSpan={7} className="empty-msg">No records found.</td></tr>}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // }
// import React, { useEffect, useState } from "react";
// import { api } from "../../api";
// import "../Shared.css";
// import FeedbackForm from "../../components/FeedbackForm";


// const STATUS_STYLE = {
//   "Completed": { background: "#d1fae5", color: "#065f46" },
//   "In Progress": { background: "#dbeafe", color: "#1e40af" },
//   "Pending": { background: "#fef9c3", color: "#92400e" },
// };

// export default function ServiceHistory() {
//   const [bookings, setBookings] = useState([]);
//   const [filter, setFilter] = useState("All");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [feedbackBooking, setFeedbackBooking] = useState(null);

//   useEffect(() => {
//     api.getBookings()
//       .then(setBookings)
//       .catch(() => setError("Could not load service history."))
//       .finally(() => setLoading(false));
//   }, []);

//   const filtered =
//     filter === "All"
//       ? bookings
//       : bookings.filter((b) => b.status === filter);

//   return (
//     <div className="page-container">

//       <div className="page-header">
//         <div>
//           <h1>Service History 📄</h1>
//           <p>All your past and current service bookings.</p>
//         </div>
//       </div>

//       {error && (
//         <div className="error-banner">
//           ⚠️ {error}
//         </div>
//       )}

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
//         <div className="loading-msg">
//           Loading history…
//         </div>
//       ) : (
//         <div className="table-wrapper">
//           <table className="data-table">

//             <thead>
//               <tr>
//                 <th>Booking ID</th>
//                 <th>Vehicle</th>
//                 <th>Service</th>
//                 <th>Date</th>
//                 <th>Time Slot</th>
//                 <th>Status</th>
//               </tr>
//             </thead>

//             <tbody>

//               {filtered.map((b) => (
//                 <React.Fragment key={b.id}>

//                   <tr>

//                     <td>
//                       <strong>
//                         BK{String(b.id).padStart(3, "0")}
//                       </strong>
//                     </td>

//                     <td>
//                       {b.reg_no} – {b.make} {b.model}
//                     </td>

//                     <td>
//                       {b.service_type}
//                     </td>

//                     <td>
//                       {b.booking_date?.slice(0, 10)}
//                     </td>

//                     <td>
//                       {b.time_slot}
//                     </td>

//                     <td>

//                       <span
//                         className="status-badge"
//                         style={STATUS_STYLE[b.status]}
//                       >
//                         {b.status}
//                       </span>

//                       {b.status === "Completed" && (
//                         <button
//                           onClick={() => setFeedbackBooking(b)}
//                           style={{
//                             marginLeft: "10px",
//                             padding: "5px 8px",
//                             cursor: "pointer"
//                           }}
//                         >
//                           ⭐ Rate
//                         </button>
//                       )}

//                     </td>

//                   </tr>

//                   {feedbackBooking?.id === b.id && (
//                     <tr>
//                       <td colSpan="6">

//                         <FeedbackForm
//                           booking={b}
//                           onSubmitted={() => {
//                             setFeedbackBooking(null);
//                           }}
//                         />

//                       </td>
//                     </tr>
//                   )}

//                 </React.Fragment>
//               ))}

//               {filtered.length === 0 && (
//                 <tr>
//                   <td colSpan={6} className="empty-msg">
//                     No records found.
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

import React, {
  useEffect,
  useState
} from "react";

import { api } from "../../api";

import "../Shared.css";

import FeedbackForm
  from "../../components/FeedbackForm";


// ============================================================
// STATUS
// ============================================================

const STATUS_STYLE = {

  "Completed": {
    background: "#d1fae5",
    color: "#065f46"
  },

  "In Progress": {
    background: "#dbeafe",
    color: "#1e40af"
  },

  "Pending": {
    background: "#fef9c3",
    color: "#92400e"
  }

};


// ============================================================
// COMPONENT
// ============================================================

export default function ServiceHistory() {

  const [bookings, setBookings] =
    useState([]);

  const [filter, setFilter] =
    useState("All");

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [feedbackBooking, setFeedbackBooking] =
    useState(null);

  const [downloadingInvoice, setDownloadingInvoice] =
    useState(null);


  // ==========================================================
  // LOAD BOOKINGS
  // ==========================================================

  useEffect(() => {

    loadBookings();

  }, []);


  async function loadBookings() {

    try {

      const data =
        await api.getBookings();

      setBookings(data);

    } catch (err) {

      setError(
        "Could not load service history."
      );

    } finally {

      setLoading(false);

    }
  }


  // ==========================================================
  // DOWNLOAD INVOICE
  // ==========================================================

  const handleDownloadInvoice =
    async (bookingId) => {

      try {

        setError("");

        setDownloadingInvoice(
          bookingId
        );

        await api.downloadInvoice(
          bookingId
        );

      } catch (err) {

        setError(
          "Failed to download invoice: " +
          err.message
        );

      } finally {

        setDownloadingInvoice(null);

      }
    };


  // ==========================================================
  // FEEDBACK SUBMITTED
  // ==========================================================

  const handleFeedbackSubmitted =
    (bookingId, result) => {

      setBookings((previous) =>

        previous.map((booking) =>

          booking.id === bookingId

            ? {
                ...booking,
                ...result
              }

            : booking

        )

      );

      setFeedbackBooking(null);
    };


  // ==========================================================
  // FILTER
  // ==========================================================

  const filtered =
    filter === "All"
      ? bookings
      : bookings.filter(
          (b) =>
            b.status === filter
        );


  // ==========================================================
  // UI
  // ==========================================================

  return (

    <div className="page-container">

      {/* HEADER */}

      <div className="page-header">

        <div>

          <h1>
            Service History 📄
          </h1>

          <p>
            All your past and current
            service bookings.
          </p>

        </div>

      </div>


      {/* ERROR */}

      {error && (

        <div className="error-banner">

          ⚠️ {error}

        </div>

      )}


      {/* FILTER */}

      <div className="filter-tabs">

        {[
          "All",
          "Pending",
          "In Progress",
          "Completed"
        ].map((f) => (

          <button
            key={f}
            className={
              `filter-tab ${
                filter === f
                  ? "active"
                  : ""
              }`
            }
            onClick={() =>
              setFilter(f)
            }
          >

            {f}

            {" "}

            (
            {
              f === "All"
                ? bookings.length
                : bookings.filter(
                    (b) =>
                      b.status === f
                  ).length
            }
            )

          </button>

        ))}

      </div>


      {/* LOADING */}

      {loading ? (

        <div className="loading-msg">

          Loading history…

        </div>

      ) : (

        <div className="table-wrapper">

          <table className="data-table">

            <thead>

              <tr>

                <th>
                  Booking ID
                </th>

                <th>
                  Vehicle
                </th>

                <th>
                  Service
                </th>

                <th>
                  Date
                </th>

                <th>
                  Time Slot
                </th>

                <th>
                  Status
                </th>

                <th>
  Total Amount
</th>

                <th>
                  Your Rating
                </th>

                <th>
                  Invoice
                </th>

              </tr>

            </thead>


            <tbody>

              {filtered.map((b) => (

                <React.Fragment
                  key={b.id}
                >

                  {/* BOOKING ROW */}

                  <tr>

                    <td>

                      <strong>

                        BK
                        {String(b.id)
                          .padStart(
                            3,
                            "0"
                          )}

                      </strong>

                    </td>


                    <td>

                      {b.reg_no}

                      {" – "}

                      {b.make}

                      {" "}

                      {b.model}

                    </td>


                    <td>

                      {b.service_type}

                    </td>


                    <td>

                      {b.booking_date
                        ?.slice(
                          0,
                          10
                        )}

                    </td>


                    <td>

                      {b.time_slot}

                    </td>


                    {/* STATUS */}

                    <td>

                      <span
                        className="status-badge"
                        style={
                          STATUS_STYLE[
                            b.status
                          ]
                        }
                      >

                        {b.status}

                      </span>

                    </td>

                    {/* TOTAL AMOUNT */}

<td>
  {b.status === "Completed" ? (
    <strong>
      ₹{Number(b.total_amount || 0).toFixed(2)}
    </strong>
  ) : (
    <span className="muted-text">
      —
    </span>
  )}
</td>


                    {/* RATING */}

                    <td>

                      {b.status !==
                      "Completed" ? (

                        <span
                          className="muted-text"
                        >
                          —
                        </span>

                      ) : b.my_rating ? (

                        <span
                          className="star-display"
                        >

                          {"★".repeat(
                            b.my_rating
                          )}

                          {"☆".repeat(
                            5 -
                              b.my_rating
                          )}

                        </span>

                      ) : (

                        <button
                          className="rate-link-btn"
                          onClick={() =>
                            setFeedbackBooking(
                              b
                            )
                          }
                        >

                          ⭐ Rate service

                        </button>

                      )}

                    </td>


                    {/* INVOICE */}

                    <td>

                      {b.status ===
                      "Completed" ? (

                        <button
                          className="invoice-btn"
                          onClick={() =>
                            handleDownloadInvoice(
                              b.id
                            )
                          }
                          disabled={
                            downloadingInvoice ===
                            b.id
                          }
                        >

                          {downloadingInvoice ===
                          b.id

                            ? "Downloading…"

                            : "📄 Invoice"}

                        </button>

                      ) : (

                        <span
                          className="muted-text"
                        >

                          Available after
                          completion

                        </span>

                      )}

                    </td>

                  </tr>


                  {/* FEEDBACK FORM */}

                  {feedbackBooking?.id ===
                    b.id && (

                    <tr>

                      <td
                        colSpan="8"
                      >

                        <FeedbackForm
                          booking={b}

                          onSubmitted={(
                            result
                          ) =>
                            handleFeedbackSubmitted(
                              b.id,
                              result
                            )
                          }
                        />

                      </td>

                    </tr>

                  )}

                </React.Fragment>

              ))}


              {/* EMPTY */}

              {filtered.length ===
                0 && (

                <tr>

                  <td
                    colSpan="8"
                    className="empty-msg"
                  >

                    No records found.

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
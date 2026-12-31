// import React, { useEffect, useState } from "react";
// import { api } from "../../api";
// import "../Shared.css";

// const SERVICES = ["General Service","Oil & Filter Change","Tyre Rotation","Brake Inspection","AC Service","Battery Check","Full Checkup"];
// const SLOTS    = ["09:00 AM","10:00 AM","11:00 AM","12:00 PM","02:00 PM","03:00 PM","04:00 PM"];
// const EMPTY    = { vehicle_id: "", service_type: "", booking_date: "", time_slot: "", notes: "" };

// export default function BookService() {
//   const [vehicles, setVehicles]   = useState([]);
//   const [form, setForm]           = useState(EMPTY);
//   const [submitted, setSubmitted] = useState(false);
//   const [bookingRef, setBookingRef] = useState("");
//   const [loading, setLoading]     = useState(true);
//   const [saving, setSaving]       = useState(false);
//   const [error, setError]         = useState("");
//   const [technicians, setTechnicians] = useState([]);

//   // useEffect(() => {
//   //   api.getVehicles()
//   //     .then(setVehicles)
//   //     .catch(() => setError("Could not load vehicles. Please add a vehicle first."))
//   //     .finally(() => setLoading(false));
//   // }, []);
//   // Load vehicles
// useEffect(() => {
//   api.getVehicles()
//     .then(setVehicles)
//     .catch(() =>
//       setError("Could not load vehicles. Please add a vehicle first.")
//     )
//     .finally(() => setLoading(false));
// }, []);

// // Load technicians
// useEffect(() => {
//   api.getTechnicians()
//     .then(setTechnicians)
//     .catch((err) => {
//       console.error("Failed to load technicians:", err);
//     });
// }, []);

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSaving(true); setError("");
//     try {
//       const data = await api.createBooking(form);
//       setBookingRef("BK" + String(data.id).padStart(3, "0"));
//       setSubmitted(true);
//     } catch (err) { setError(err.message); }
//     finally { setSaving(false); }
//   };

//   const selectedV = vehicles.find((v) => v.id === Number(form.vehicle_id));

//   if (submitted) {
//     return (
//       <div className="page-container">
//         <div className="success-card">
//           <div className="success-icon">✅</div>
//           <h2>Booking Confirmed!</h2>
//           <p>Booking ID: <strong>{bookingRef}</strong></p>
//           <p>Service: <strong>{form.service_type}</strong></p>
//           {selectedV && <p>Vehicle: <strong>{selectedV.make} {selectedV.model}</strong></p>}
//           <p>Date &amp; Time: <strong>{form.booking_date} at {form.time_slot}</strong></p>
//           <button className="btn-primary" onClick={() => { setSubmitted(false); setForm(EMPTY); }}>
//             Book Another Service
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="page-container">
//       <div className="page-header">
//         <div>
//           <h1>Book a Service 📅</h1>
//           <p>Schedule your vehicle service appointment.</p>
//         </div>
//       </div>

//       {error && <div className="error-banner">⚠️ {error}</div>}

//       <div className="form-card" style={{ maxWidth: 580 }}>
//         {loading ? <div className="loading-msg">Loading vehicles…</div> : (
//           <form onSubmit={handleSubmit} className="grid-form single-col">
//             <div className="form-group">
//               <label>Select Vehicle</label>
//               <select name="vehicle_id" value={form.vehicle_id} onChange={handleChange} required>
//                 <option value="">-- Choose a vehicle --</option>
//                 {vehicles.map((v) => (
//                   <option key={v.id} value={v.id}>{v.reg_no} – {v.make} {v.model}</option>
//                 ))}
//               </select>
//               {vehicles.length === 0 && (
//                 <small style={{ color: "#e94560", marginTop: 4 }}>
//                   No vehicles found. <a href="/customer/vehicles">Add a vehicle first.</a>
//                 </small>
//               )}
//             </div>

//             <div className="form-group">
//               <label>Service Type</label>
//               <select name="service_type" value={form.service_type} onChange={handleChange} required>
//                 <option value="">-- Select service --</option>
//                 {SERVICES.map((s) => <option key={s}>{s}</option>)}
//               </select>
//             </div>

//             <div className="form-group">
//               <label>Preferred Date</label>
//               <input name="booking_date" type="date" value={form.booking_date} onChange={handleChange}
//                 min={new Date().toISOString().split("T")[0]} required />
//             </div>

//             <div className="form-group">
//               <label>Preferred Time</label>
//               <select name="time_slot" value={form.time_slot} onChange={handleChange} required>
//                 <option value="">-- Select time slot --</option>
//                 {SLOTS.map((t) => <option key={t}>{t}</option>)}
//               </select>
//             </div>

//             <div className="form-group">
//               <label>Additional Notes (optional)</label>
//               <textarea name="notes" value={form.notes} onChange={handleChange}
//                 placeholder="Describe any issue with your vehicle…" rows={3} />
//             </div>

//             <div className="form-actions">
//               <button type="submit" className="btn-primary"
//                 disabled={saving || vehicles.length === 0}>
//                 {saving ? "Submitting…" : "Confirm Booking"}
//               </button>
//             </div>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { api } from "../../api";
import "../Shared.css";
import "./BookService.css";


const SERVICES = [
  "General Service",
  "Engine Service",
  "Oil & Filter Change",
  "Tyre Rotation",
  "Brake Inspection",
  "AC Service",
  "Battery Check",
  "Full Checkup",
  "Electrical Service",
  "Body & Paint",
];


const SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM"
];


const EMPTY = {
  vehicle_id: "",
  service_type: "",
  booking_date: "",
  time_slot: "",
  technician_id: "",
  notes: ""
};


export default function BookService() {

  const [vehicles, setVehicles] = useState([]);

  const [technicians, setTechnicians] =
    useState([]);

  const [form, setForm] =
    useState(EMPTY);

  const [submitted, setSubmitted] =
    useState(false);

  const [bookingRef, setBookingRef] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");


  useEffect(() => {

    const loadData = async () => {

      try {

        const [
          vehiclesData,
          techniciansData
        ] = await Promise.all([
          api.getVehicles(),
          api.getTechnicians()
        ]);

        setVehicles(vehiclesData);
        setTechnicians(techniciansData);

      } catch (err) {

        console.error(err);

        setError(
          "Could not load vehicles or technicians."
        );

      } finally {

        setLoading(false);

      }
    };


    loadData();

  }, []);


  const handleChange = (e) => {

    const {
      name,
      value
    } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    setSaving(true);
    setError("");


    try {

      const data =
        await api.createBooking(form);


      setBookingRef(
        "BK" +
        String(data.id).padStart(3, "0")
      );


      setSubmitted(true);


    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }
  };


  const selectedVehicle =
    vehicles.find(
      v => v.id === Number(form.vehicle_id)
    );


  const selectedTechnician =
    technicians.find(
      t => t.id === Number(form.technician_id)
    );


  if (submitted) {

    return (

      <div className="page-container">

        <div className="success-card">

          <div className="success-icon">
            ✅
          </div>

          <h2>
            Booking Confirmed!
          </h2>

          <p>
            Booking ID:
            {" "}
            <strong>
              {bookingRef}
            </strong>
          </p>

          <p>
            Service:
            {" "}
            <strong>
              {form.service_type}
            </strong>
          </p>

          {selectedVehicle && (
            <p>
              Vehicle:
              {" "}
              <strong>
                {selectedVehicle.make}
                {" "}
                {selectedVehicle.model}
              </strong>
            </p>
          )}

          {selectedTechnician && (
            <p>
              Technician:
              {" "}
              <strong>
                {selectedTechnician.name}
              </strong>
              {" "}
              —{" "}
              {selectedTechnician.specialization}
            </p>
          )}

          <p>
            Date & Time:
            {" "}
            <strong>
              {form.booking_date}
              {" "}
              at
              {" "}
              {form.time_slot}
            </strong>
          </p>


          <button
            className="btn-primary"
            onClick={() => {
              setSubmitted(false);
              setForm(EMPTY);
            }}
          >
            Book Another Service
          </button>

        </div>

      </div>
    );
  }


  return (

    <div className="page-container">

      <div className="page-header">

        <div>

          <h1>
            Book a Service 📅
          </h1>

          <p>
            Schedule your vehicle service appointment.
          </p>

        </div>

      </div>


      {error && (
        <div className="error-banner">
          ⚠️ {error}
        </div>
      )}


      <div className="booking-form-card">

        {loading ? (

          <div className="loading-msg">
            Loading vehicles and technicians…
          </div>

        ) : (

          <form
            onSubmit={handleSubmit}
            className="booking-grid"
          >

            {/* Vehicle */}

            <div className="form-group">

              <label>
                Select Vehicle
                <span>*</span>
              </label>

              <select
                name="vehicle_id"
                value={form.vehicle_id}
                onChange={handleChange}
                required
              >

                <option value="">
                  -- Choose a vehicle --
                </option>

                {vehicles.map(v => (

                  <option
                    key={v.id}
                    value={v.id}
                  >
                    {v.reg_no}
                    {" – "}
                    {v.make}
                    {" "}
                    {v.model}
                  </option>

                ))}

              </select>

            </div>


            {/* Service */}

            <div className="form-group">

              <label>
                Service Type
                <span>*</span>
              </label>

              <select
                name="service_type"
                value={form.service_type}
                onChange={handleChange}
                required
              >

                <option value="">
                  -- Select service --
                </option>

                {SERVICES.map(service => (

                  <option
                    key={service}
                    value={service}
                  >
                    {service}
                  </option>

                ))}

              </select>

            </div>


            {/* Date */}

            <div className="form-group">

              <label>
                Preferred Date
                <span>*</span>
              </label>

              <input
                type="date"
                name="booking_date"
                value={form.booking_date}
                onChange={handleChange}
                min={
                  new Date()
                    .toISOString()
                    .split("T")[0]
                }
                required
              />

            </div>


            {/* Time */}

            <div className="form-group">

              <label>
                Preferred Time
                <span>*</span>
              </label>

              <select
                name="time_slot"
                value={form.time_slot}
                onChange={handleChange}
                required
              >

                <option value="">
                  -- Select time slot --
                </option>

                {SLOTS.map(slot => (

                  <option
                    key={slot}
                    value={slot}
                  >
                    {slot}
                  </option>

                ))}

              </select>

            </div>


            {/* Technician */}

            <div className="form-group technician-field">

              <label>
                Select Technician
                <span>*</span>
              </label>

              <select
                name="technician_id"
                value={form.technician_id}
                onChange={handleChange}
                required
              >

                <option value="">
                  -- Choose a technician --
                </option>

                {technicians.map(technician => (

                  <option
                    key={technician.id}
                    value={technician.id}
                  >
                    {technician.name}
                    {" — "}
                    {technician.specialization}
                  </option>

                ))}

              </select>

              <small>
                Select your preferred technician
                for this service.
              </small>

            </div>


            {/* Notes */}

            <div className="form-group notes-field">

              <label>
                Additional Notes
                {" "}
                <small>
                  (optional)
                </small>
              </label>

              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                placeholder="Describe any issue with your vehicle..."
                rows="4"
              />

            </div>


            {/* Submit */}

            <div className="booking-actions">

              <button
                type="submit"
                className="btn-primary booking-submit"
                disabled={
                  saving ||
                  vehicles.length === 0 ||
                  technicians.length === 0
                }
              >

                {saving
                  ? "Confirming..."
                  : "Confirm Booking"}

              </button>

            </div>

          </form>

        )}

      </div>


      {/* Information */}

      <div className="technician-info">

        <div className="info-icon">
          ℹ️
        </div>

        <div>

          <h3>
            Why choose a technician?
          </h3>

          <p>
            Selecting a technician helps us
            assign the right expert to your
            vehicle, ensuring faster and better
            service.
          </p>

        </div>

      </div>

    </div>
  );
}
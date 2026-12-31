// import React, { useEffect, useState } from "react";
// import { api } from "../../api";
// import "../Shared.css";

// export default function ManageTechnicians() {

//   const [technicians, setTechnicians] = useState([]);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     password: "",
//     specialization: ""
//   });

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");


//   const loadTechnicians = async () => {

//     try {

//       const data = await api.getTechnicians();

//       setTechnicians(data);

//     } catch (err) {

//       setError(err.message);

//     } finally {

//       setLoading(false);

//     }
//   };


//   useEffect(() => {
//     loadTechnicians();
//   }, []);


//   const handleChange = (e) => {

//     setForm({
//       ...form,
//       [e.target.name]: e.target.value
//     });

//   };


//   const handleSubmit = async (e) => {

//     e.preventDefault();

//     setError("");
//     setMessage("");

//     setSaving(true);

//     try {

//       await api.createTechnician(form);

//       setMessage("Technician created successfully.");

//       setForm({
//         name: "",
//         email: "",
//         phone: "",
//         password: "",
//         specialization: ""
//       });

//       loadTechnicians();

//     } catch (err) {

//       setError(err.message);

//     } finally {

//       setSaving(false);

//     }
//   };


//   const handleDelete = async (id) => {

//     if (!window.confirm(
//       "Are you sure you want to delete this technician?"
//     )) {
//       return;
//     }

//     try {

//       await api.deleteTechnician(id);

//       loadTechnicians();

//     } catch (err) {

//       setError(err.message);

//     }
//   };


//   return (

//     <div className="page-container">

//       <div className="page-header">

//         <div>

//           <h1>Manage Technicians 🔧</h1>

//           <p>
//             Create and manage mechanics and technicians.
//           </p>

//         </div>

//       </div>


//       {error && (
//         <div className="error-banner">
//           ⚠️ {error}
//         </div>
//       )}


//       {message && (
//         <div className="success-banner">
//           ✅ {message}
//         </div>
//       )}


//       {/* CREATE TECHNICIAN */}

//       <div className="form-card">

//         <h2>Add Technician</h2>

//         <form onSubmit={handleSubmit}>

//           <div className="form-grid">

//             <div>

//               <label>Name</label>

//               <input
//                 name="name"
//                 value={form.name}
//                 onChange={handleChange}
//                 placeholder="Technician name"
//                 required
//               />

//             </div>


//             <div>

//               <label>Email</label>

//               <input
//                 type="email"
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 placeholder="technician@email.com"
//                 required
//               />

//             </div>


//             <div>

//               <label>Phone</label>

//               <input
//                 type="tel"
//                 name="phone"
//                 value={form.phone}
//                 onChange={handleChange}
//                 placeholder="Enter 10 digits"
//                 required
//               />

//             </div>


//             <div>

//               <label>Password</label>

//               <input
//                 type="password"
//                 name="password"
//                 value={form.password}
//                 onChange={handleChange}
//                 placeholder=""
//                 required
//               />

//             </div>


//             <div>

//               <label>Specialization</label>

//               <select
//                 name="specialization"
//                 value={form.specialization}
//                 onChange={handleChange}
//               >

//                 <option value="">
//                   Select specialization
//                 </option>

//                 <option value="General Mechanic">
//                   General Mechanic
//                 </option>

//                 <option value="Engine Specialist">
//                   Engine Specialist
//                 </option>

//                 <option value="Electrical Technician">
//                   Electrical Technician
//                 </option>

//                 <option value="AC Technician">
//                   AC Technician
//                 </option>

//                 <option value="Brake Specialist">
//                   Brake Specialist
//                 </option>

//               </select>

//             </div>

//           </div>


//           <button
//             type="submit"
//             disabled={saving}
//           >

//             {saving
//               ? "Creating..."
//               : "Create Technician"}

//           </button>

//         </form>

//       </div>


//       {/* TECHNICIAN LIST */}

//       <div className="table-wrapper">

//         <h2>Technicians</h2>

//         {loading ? (

//           <div className="loading-msg">
//             Loading technicians...
//           </div>

//         ) : (

//           <table className="data-table">

//             <thead>

//               <tr>

//                 <th>ID</th>
//                 <th>Name</th>
//                 <th>Email</th>
//                 <th>Phone</th>
//                 <th>Specialization</th>
//                 <th>Action</th>

//               </tr>

//             </thead>


//             <tbody>

//               {technicians.map((technician) => (

//                 <tr key={technician.id}>

//                   <td>
//                     {technician.id}
//                   </td>

//                   <td>
//                     <strong>
//                       {technician.name}
//                     </strong>
//                   </td>

//                   <td>
//                     {technician.email}
//                   </td>

//                   <td>
//                     {technician.phone}
//                   </td>

//                   <td>
//                     {technician.specialization ||
//                       "General Mechanic"}
//                   </td>

//                   <td>

//                     <button
//                       onClick={() =>
//                         handleDelete(technician.id)
//                       }
//                     >
//                       Delete
//                     </button>

//                   </td>

//                 </tr>

//               ))}


//               {technicians.length === 0 && (

//                 <tr>

//                   <td
//                     colSpan="6"
//                     className="empty-msg"
//                   >
//                     No technicians found.
//                   </td>

//                 </tr>

//               )}

//             </tbody>

//           </table>

//         )}

//       </div>

//     </div>

//   );
// }

import React, { useEffect, useState } from "react";
import { api } from "../../api";
import "../Shared.css";
import "./Technicians.css";

const SPECIALIZATIONS = [
  "General Mechanic",
  "Engine Specialist",
  "AC Technician",
  "Brake Specialist",
  "Electrical Technician",
  "Tyre Specialist",
  "Body & Paint",
  "Transmission Specialist"
];

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  password: "",
  specialization: ""
};

export default function Technicians() {
  const [technicians, setTechnicians] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ─────────────────────────────────────────────
  // Load technicians
  // ─────────────────────────────────────────────

  const loadTechnicians = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await api.getTechnicians();
      setTechnicians(data);

    } catch (err) {
      console.error(err);
      setError("Could not load technicians.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTechnicians();
  }, []);

  // ─────────────────────────────────────────────
  // Form change
  // ─────────────────────────────────────────────

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // ─────────────────────────────────────────────
  // Create technician
  // ─────────────────────────────────────────────

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Basic validation
    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Enter a valid 10-digit Indian phone number.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setSaving(true);

    try {
      await api.createTechnician(form);

      setSuccess("Technician created successfully.");

      setForm(EMPTY_FORM);

      await loadTechnicians();

    } catch (err) {
      console.error(err);
      setError(err.message || "Could not create technician.");
    } finally {
      setSaving(false);
    }
  };

  // ─────────────────────────────────────────────
  // Delete technician
  // ─────────────────────────────────────────────

  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${name}?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await api.deleteTechnician(id);

      setSuccess("Technician deleted successfully.");

      await loadTechnicians();

    } catch (err) {
      console.error(err);
      setError(err.message || "Could not delete technician.");
    }
  };

  return (
    <div className="page-container">

      {/* ───────────────── HEADER ───────────────── */}

      <div className="page-header">
        <div>
          <h1>Manage Technicians 🔧</h1>
          <p>Create and manage mechanics and technicians.</p>
        </div>

        <div className="technician-count">
          {technicians.length}{" "}
          {technicians.length === 1 ? "technician" : "technicians"}
        </div>
      </div>

      {/* ───────────────── MESSAGES ───────────────── */}

      {error && (
        <div className="error-banner">
          ⚠️ {error}
        </div>
      )}

      {success && (
        <div className="success-banner">
          ✅ {success}
        </div>
      )}

      {/* ───────────────── ADD FORM ───────────────── */}

      <div className="technician-form-card">

        <div className="technician-form-header">
          <div className="technician-form-icon">
            🔧
          </div>

          <div>
            <h2>Add New Technician</h2>
            <p>
              Create a technician account and assign their specialization.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="technician-form-grid">

            {/* Name */}

            <div className="form-group">
              <label>
                Full Name <span>*</span>
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter technician name"
                required
              />
            </div>

            {/* Email */}

            <div className="form-group">
              <label>
                Email Address <span>*</span>
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="technician@example.com"
                required
              />
            </div>

            {/* Phone */}

            <div className="form-group">
              <label>
                Phone Number <span>*</span>
              </label>

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");

                  if (value.length <= 10) {
                    setForm((prev) => ({
                      ...prev,
                      phone: value
                    }));
                  }
                }}
                placeholder="9876543210"
                maxLength="10"
                inputMode="numeric"
                required
              />

              <small>
                Enter a 10-digit Indian mobile number.
              </small>
            </div>

            {/* Password */}

            <div className="form-group">
              <label>
                Password <span>*</span>
              </label>

              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Minimum 6 characters"
                minLength="6"
                required
              />
            </div>

            {/* Specialization */}

            <div className="form-group technician-specialization">
              <label>
                Specialization <span>*</span>
              </label>

              <select
                name="specialization"
                value={form.specialization}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select specialization
                </option>

                {SPECIALIZATIONS.map((specialization) => (
                  <option
                    key={specialization}
                    value={specialization}
                  >
                    {specialization}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Buttons */}

          <div className="technician-form-actions">

            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setForm(EMPTY_FORM);
                setError("");
                setSuccess("");
              }}
              disabled={saving}
            >
              Clear
            </button>

            <button className="btn-primary" type="submit">
        <span className="plus-icon">+</span> Create Technician</button>
          </div>
        </form>
      </div>

      {/* ───────────────── TECHNICIAN TABLE ───────────────── */}

      <div className="technician-table-card">

        <div className="technician-table-header">
          <div>
            <h2>Technicians</h2>
            <p>
              View and manage all registered technicians.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="loading-msg">
            Loading technicians...
          </div>
        ) : technicians.length === 0 ? (

          <div className="technician-empty">
            <div className="empty-icon">🔧</div>

            <h3>No technicians found</h3>

            <p>
              Create your first technician using the form above.
            </p>
          </div>

        ) : (

          <div className="table-wrapper">

            <table className="data-table technician-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Technician</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Specialization</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {technicians.map((technician) => (

                  <tr key={technician.id}>

                    <td>
                      <strong>
                        #{technician.id}
                      </strong>
                    </td>

                    <td>
                      <div className="technician-name-cell">

                        <div className="technician-avatar">
                          {technician.name
                            ?.charAt(0)
                            ?.toUpperCase()}
                        </div>

                        <strong>
                          {technician.name}
                        </strong>

                      </div>
                    </td>

                    <td>
                      {technician.email}
                    </td>

                    <td>
                      {technician.phone}
                    </td>

                    <td>
                      <span className="specialization-badge">
                        {technician.specialization}
                      </span>
                    </td>

                    <td>

                      <button
                        className="delete-technician-btn"
                        onClick={() =>
                          handleDelete(
                            technician.id,
                            technician.name
                          )
                        }
                      >
                        🗑 Delete
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}
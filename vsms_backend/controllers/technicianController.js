// const db = require("../config/db");
// const bcrypt = require("bcryptjs");

// // ─────────────────────────────────────────────
// // CREATE TECHNICIAN
// // ─────────────────────────────────────────────

// exports.createTechnician = async (req, res) => {
//   try {
//     const { name, email, phone, password, specialization } = req.body;

//     if (!name || !email || !phone || !password || !specialization) {
//       return res.status(400).json({
//         message: "All fields are required",
//       });
//     }

//     const [result] = await db.query(
//       `
//         INSERT INTO technicians
//         (name, email, phone, password, specialization)
//         VALUES (?, ?, ?, ?, ?)
//         `,
//       [name, email, phone, password, specialization]
//     );

//     res.status(201).json({
//       message: "Technician created successfully",
//       id: result.insertId,
//     });
//   } catch (error) {
//     console.error("Create technician error:", error);

//     if (error.code === "ER_DUP_ENTRY") {
//       return res.status(400).json({
//         message: "Technician email already exists",
//       });
//     }

//     res.status(500).json({
//       message: "Failed to create technician",
//     });
//   }
// };

// // ─────────────────────────────────────────────
// // GET ALL TECHNICIANS
// // ─────────────────────────────────────────────

// exports.getTechnicians = async (req, res) => {
//   try {
//     const [rows] = await db.query(`
//         SELECT
//           id,
//           name,
//           email,
//           phone,
//           specialization,
//           created_at
//         FROM technicians
//         ORDER BY id DESC
//       `);

//     res.json(rows);
//   } catch (error) {
//     console.error("Get technicians error:", error);

//     res.status(500).json({
//       message: "Failed to load technicians",
//     });
//   }
// };

// // ─────────────────────────────────────────────
// // DELETE TECHNICIAN
// // ─────────────────────────────────────────────

// exports.deleteTechnician = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const [result] = await db.query("DELETE FROM technicians WHERE id = ?", [
//       id,
//     ]);

//     if (result.affectedRows === 0) {
//       return res.status(404).json({
//         message: "Technician not found",
//       });
//     }

//     res.json({
//       message: "Technician deleted successfully",
//     });
//   } catch (error) {
//     console.error("Delete technician error:", error);

//     res.status(500).json({
//       message: "Failed to delete technician",
//     });
//   }
// };

const db = require("../config/db");

exports.getTechnicians = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        id,
        name,
        email,
        phone,
        specialization,
        created_at
      FROM technicians
      ORDER BY id DESC
    `);

    res.json(rows);
  } catch (error) {
    console.error("Get technicians error:", error);
    res.status(500).json({
      message: "Failed to load technicians"
    });
  }
};


exports.createTechnician = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      password,
      specialization
    } = req.body;

    if (!name || !email || !phone || !password || !specialization) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const [existing] = await db.query(
      "SELECT id FROM technicians WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        message: "Technician email already exists"
      });
    }

    const [result] = await db.query(
      `INSERT INTO technicians
       (name, email, phone, password, specialization)
       VALUES (?, ?, ?, ?, ?)`,
      [
        name,
        email,
        phone,
        password,
        specialization
      ]
    );

    res.status(201).json({
      message: "Technician created successfully",
      id: result.insertId
    });

  } catch (error) {
    console.error("Create technician error:", error);

    res.status(500).json({
      message: "Failed to create technician"
    });
  }
};


exports.deleteTechnician = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query(
      "DELETE FROM technicians WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Technician not found"
      });
    }

    res.json({
      message: "Technician deleted successfully"
    });

  } catch (error) {
    console.error("Delete technician error:", error);

    res.status(500).json({
      message: "Failed to delete technician"
    });
  }
};

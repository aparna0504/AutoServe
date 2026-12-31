import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

import Login    from "./pages/Login";
import Register from "./pages/Register";

import Navbar          from "./components/Navbar";
import CustomerDash    from "./pages/customer/Dashboard";
import MyVehicles      from "./pages/customer/MyVehicles";
import BookService     from "./pages/customer/BookService";
import ServiceHistory  from "./pages/customer/ServiceHistory";

import AdminDash       from "./pages/admin/Dashboard";
import ManageBookings  from "./pages/admin/ManageBookings";
import ManageCustomers from "./pages/admin/ManageCustomers";
import ManageTechnicians from "./pages/admin/ManageTechnicians";
import AdminFeedback   from "./pages/admin/Feedback";


// Protect routes based on login + role
function PrivateRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/login" replace />;
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/"        element={<Navigate to="/login" replace />} />
          <Route path="/login"   element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Customer */}
          <Route path="/customer"          element={<PrivateRoute role="customer"><CustomerDash /></PrivateRoute>} />
          <Route path="/customer/vehicles" element={<PrivateRoute role="customer"><MyVehicles /></PrivateRoute>} />
          <Route path="/customer/book"     element={<PrivateRoute role="customer"><BookService /></PrivateRoute>} />
          <Route path="/customer/history"  element={<PrivateRoute role="customer"><ServiceHistory /></PrivateRoute>} />

          {/* Admin */}
          <Route path="/admin"            element={<PrivateRoute role="admin"><AdminDash /></PrivateRoute>} />
          <Route path="/admin/bookings"   element={<PrivateRoute role="admin"><ManageBookings /></PrivateRoute>} />
          <Route path="/admin/customers"  element={<PrivateRoute role="admin"><ManageCustomers /></PrivateRoute>} />
          <Route path="/admin/technicians"element={<PrivateRoute role="admin"><ManageTechnicians /></PrivateRoute>}/>
          <Route path="/admin/feedback"   element={<PrivateRoute role="admin"><AdminFeedback /></PrivateRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
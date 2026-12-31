import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ToastProvider } from "./context/Toast";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import CustomerDash from "./pages/customer/Dashboard";
import MyVehicles from "./pages/customer/MyVehicles";
import BookService from "./pages/customer/BookService";
import ServiceHistory from "./pages/customer/ServiceHistory";
import AdminDash from "./pages/admin/Dashboard";
import ManageBookings from "./pages/admin/ManageBookings";
import ManageCustomers from "./pages/admin/ManageCustomers";
import ManageTechnicians from "./pages/admin/ManageTechnicians";
import AdminFeedback from "./pages/admin/Feedback";

function PrivateRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to={user.role === "admin" ? "/admin" : "/customer"} replace />;
  return (
    <>
      <Navbar />
      <main className="page">{children}</main>
    </>
  );
}

const C = (el) => <PrivateRoute role="customer">{el}</PrivateRoute>;
const A = (el) => <PrivateRoute role="admin">{el}</PrivateRoute>;

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/customer" element={C(<CustomerDash />)} />
            <Route path="/customer/vehicles" element={C(<MyVehicles />)} />
            <Route path="/customer/book" element={C(<BookService />)} />
            <Route path="/customer/history" element={C(<ServiceHistory />)} />

            <Route path="/admin" element={A(<AdminDash />)} />
            <Route path="/admin/bookings" element={A(<ManageBookings />)} />
            <Route path="/admin/customers" element={A(<ManageCustomers />)} />
            <Route path="/admin/technicians" element={A(<ManageTechnicians />)} />
            <Route path="/admin/feedback" element={A(<AdminFeedback />)} />

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </Router>
      </ToastProvider>
    </AuthProvider>
  );
}

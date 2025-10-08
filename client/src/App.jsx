import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import {
  Navigation,
  Hero,
  About,
  EstimateCalculator,
  Footer,
  Toaster,
} from "../components";

import AdminDashboard from "../components/AdminDashboard";
import AdminLogin from "../components/AdminLogin";
import Login from "../components/Login";
import Signup from "../components/Signup";
import AdminSignup from "../components/AdminSignup";
import ResetPassword from "../components/ResetPassword";
import Design from "../components/Design";
import Preference_form from "../components/Preference_form";
import Services from "../components/Services";
import Contact from "../components/Contact";
import Submit_Design from "../components/Submit_Design";
import CategoryGrid from "../components/CategoryGrid";
import CategoryDesign from "../components/CategoryDesign";
import CalculateEstimate from "../components/Estimation_Page";


// Reusable ProtectedRoute wrapper
const ProtectedRoute = ({ element }) => {
  const token = localStorage.getItem("token");
  return token ? element : <Navigate to="/login" />;
};

const ProtectedRouteAdmin = ({ element }) => {
  const token = localStorage.getItem("token");
  return token ? element : <Navigate to="/admin/login" />;
};

export default function App() {
  const isAdminLoggedIn = () => {
    const token = localStorage.getItem("token");
    const admin = localStorage.getItem("admin");
    return token && admin;
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navigation />

        <main className="flex-grow">
          <Routes>
            {/* -------- PUBLIC ROUTES -------- */}
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <About />
                 
                </>
              }
            />

            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="admin/signup" element={<AdminSignup />} />
             <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/designs" element={<CategoryGrid />} />
            <Route path="/designs/:category" element={<CategoryDesign />} />
            {/* <Route path="/estimate_calculator" element={<EstimateCalculator />} /> */}

            {/* -------- PROTECTED ROUTES -------- */}
            <Route
              path="/design"
              element={<ProtectedRoute element={<Design />} />}
            />
            <Route
              path="/preferences"
              element={<ProtectedRoute element={<Preference_form />} />}
            />
            <Route
              path="/estimate_calculator"
              element={<ProtectedRoute element={<CalculateEstimate />} />}
            />

            {/* -------- ADMIN ROUTES -------- */}
            <Route
              path="/admin/dashboard"
              element={
                isAdminLoggedIn() ? (
                  <AdminDashboard />
                ) : (
                  <Navigate to="/admin/login" />
                )
              }
            />
            <Route
              path="/admin/submit_design"
              element={<ProtectedRouteAdmin element={<Submit_Design />} />}
            />

            {/* -------- FALLBACK -------- */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}

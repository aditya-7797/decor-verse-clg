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

// Admin components
import AdminDashboard from "../components/AdminDashboard";
import AdminLogin from "../components/AdminLogin";
import AdminSignup from "../components/AdminSignup";
import ResetPassword from "../components/ResetPassword"; // Import reset password page
import Design from "../components/Design";
import Preference_form from "../components/Preference_form";
import Services from "../components/Services";
import Contact from "../components/Contact";
import Submit_Design from "../components/Submit_Design";
import CategoryGrid from '../components/CategoryGrid';
import CategoryDesign from '../components/CategoryDesign';

export default function App() {
  // Simple function to check if admin is logged in
  const isAdminLoggedIn = () => {
    const token = localStorage.getItem("token");
    const admin = localStorage.getItem("admin");
    return token && admin;
  };

  return (
    <Router>
      <div className="min-h-screen">
        {/* Public Navigation */}
        <Navigation />

        <main>
          <Routes>
            {/* Public routes */}
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <About />
                  {/* <Services />
                  <Contact />
                  <EstimateCalculator /> */}
                </>
              }
            />

            {/* Admin routes */}
            <Route
              path="/admin/login"
              element={
                isAdminLoggedIn() ? <Navigate to="/admin/dashboard" /> : <AdminLogin />
              }
            />
            <Route
              path="/admin/signup"
              element={
                isAdminLoggedIn() ? <Navigate to="/admin/dashboard" /> : <AdminSignup />
              }
            />
            <Route
              path="/admin/dashboard"
              element={
                isAdminLoggedIn() ? <AdminDashboard /> : <Navigate to="/admin/login" />
              }
            />

            {/* Reset password route (public, accessible via email link) */}
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Fallback for unknown routes */}
            <Route path="*" element={<Navigate to="/" />} />

            <Route path="/design" element={<Design/>} />
            <Route path="/preferences" element={<Preference_form/>} />
            <Route path="/services" element={<Services/>} />
            <Route path="/contact" element={<Contact/>} />
            <Route path="/estimate-calculator" element={<EstimateCalculator/>} />
            <Route path="/admin/submit_design" element={<Submit_Design/>} />
              <Route path="/designs" element={<CategoryGrid />} />
      <Route path="/designs/:category" element={<CategoryDesign />} />



          </Routes>
        </main>

        {/* Footer & global toast */}
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}

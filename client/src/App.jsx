import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";

// 🧩 Components (User)
import {
  Navigation,
  Hero,
  About,
  Footer,
  Toaster,
} from "../components";

import Login from "../components/Login";
import Signup from "../components/Signup";
import ResetPassword from "../components/ResetPassword";
import Services from "../components/Services";
import Contact from "../components/Contact";
import CategoryGrid from "../components/CategoryGrid";
import CategoryDesign from "../components/CategoryDesign";
import Review_Section from "../components/Review_Section";
import Design from "../components/Design";
import Preference_form from "../components/Preference_form";
import CalculateEstimate from "../components/Estimation_Page";
import ChatPage from "../components/ChatPage";
import AdminChatPage from "../components/AdminChatPage";
import AllChats from "../components/AllChats";

// 🧩 Components (Admin)
import AdminLogin from "../components/AdminLogin";
import AdminSignup from "../components/AdminSignup";
import AdminDashboard from "../components/AdminDashboard";
import Submit_Design from "../components/Submit_Design";
import AllContacts from "../components/AllContacts";
import AdminNavigation from "../components/Admin_Navigation";
import AdminEstimateRequests from "../components/AdminEstimateRequests";
import AdminDesignMessages from "../components/AdminDesignMessages";

// 🔒 Protected Routes
const ProtectedRoute = ({ element }) => {
  const token = localStorage.getItem("token");
  return token ? element : <Navigate to="/login" />;
};

const ProtectedRouteAdmin = ({ element }) => {
  const token = localStorage.getItem("admin_token");
  return token ? element : <Navigate to="/admin/login" />;
};

// 🧠 Wrapper to Conditionally Show Navigation
const Layout = ({ children }) => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen flex flex-col">
      {/* Conditional Navigation */}
      {isAdminRoute ? <AdminNavigation /> : <Navigation />}

      {/* Main Content */}
      <main className="flex-grow">{children}</main>

      {/* Footer + Toaster only for User routes */}
      {!isAdminRoute && (
        <>
          <Footer />
          <Toaster />
        </>
      )}
    </div>
  );
};

// 🌟 Main App Component
export default function App() {
  const isAdminLoggedIn = () => {
    const token = localStorage.getItem("admin_token");
    const admin = localStorage.getItem("admin");
    return token && admin;
  };

  return (
    <Router>
      <Layout>
        <Routes>
          {/* ================= USER ROUTES ================= */}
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
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/designs" element={<CategoryGrid />} />
          <Route path="/designs/:category" element={<CategoryDesign />} />
          <Route path="/reviews" element={<Review_Section />} />
          <Route path="/chat" element={<ChatPage />} />


          {/* 🔒 Protected User Routes */}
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

          {/* ================= ADMIN ROUTES ================= */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/signup" element={<AdminSignup />} />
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
          <Route
            path="/admin/contacts"
            element={<ProtectedRouteAdmin element={<AllContacts />} />}
          />
           <Route path="/admin/all_chats" element={<AllChats />} />
        <Route path="/admin/chat/:userId" element={<AdminChatPage />} />
        <Route path="/admin/estimate_requests" element={<AdminEstimateRequests />} />
        <Route path="/admin/design_messages" element={<AdminDesignMessages />} />


          {/* ================= FALLBACK ================= */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </Router>
  );
}

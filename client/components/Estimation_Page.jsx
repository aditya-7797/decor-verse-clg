import React from "react";
import Navigation from "../components/Navigation";
import EstimateForm from "../components/EstimateForm";
import Footer from "../components/Footer";

export default function CalculateEstimate() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      {/* Navigation Bar */}
      <Navigation />

      {/* Main Estimate Form Section */}
      <main className="flex-grow">
        <EstimateForm />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

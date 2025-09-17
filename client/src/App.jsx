import React from 'react';
import {
  Navigation,
  Hero,
  About,
  Services,
  Contact,
  EstimateCalculator,
  Footer,
  Toaster,
} from '../components';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Services />
        <Contact />
        <EstimateCalculator />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
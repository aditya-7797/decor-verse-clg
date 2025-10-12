import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";

const roomOptions = [
  { name: "Living Room", img: "https://i.imgur.com/7n4o7z1.jpg" },
  { name: "Bedroom", img: "https://i.imgur.com/KPL6n5G.jpg" },
  { name: "Kids Room", img: "https://i.imgur.com/jS4xWfH.jpg" },
  { name: "Bathroom", img: "https://i.imgur.com/hsAvL9R.jpg" },
  { name: "Toilet", img: "https://i.imgur.com/B6h8iyB.jpg" },
  { name: "Drawing Room", img: "https://i.imgur.com/3wC3WGb.jpg" },
  { name: "Dry Balcony", img: "https://i.imgur.com/NRq7y2F.jpg" },
];

const unitOptions = [
  { name: "TV Unit", img: "https://i.imgur.com/fx0h1zF.jpg" },
  { name: "Kitchen Trolley", img: "https://i.imgur.com/tUexQAn.jpg" },
  { name: "Cupboard", img: "https://i.imgur.com/YZlHwKh.jpg" },
  { name: "Bed", img: "https://i.imgur.com/BfXMcHT.jpg" },
  { name: "Shoe Rack", img: "https://i.imgur.com/nrZXPHB.jpg" },
  { name: "Mirror Unit", img: "https://i.imgur.com/FyF5P1N.jpg" },
  { name: "Washbasin Counter", img: "https://i.imgur.com/3j3Z5ZP.jpg" },
];

const styleOptions = [
  { name: "Modern", img: "https://i.imgur.com/yZK2SRL.jpg" },
  { name: "Classical", img: "https://i.imgur.com/jV0HTEW.jpg" },
  { name: "Contemporary", img: "https://i.imgur.com/9rnkSXY.jpg" },
];

export default function EstimateForm() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    rooms: [],
    units: [],
    sqft: "",
    style: "",
    contact: "",
    referenceImages: [],
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    const storedEmail = localStorage.getItem("email");
    if (storedUser || storedEmail) {
      setFormData((prev) => ({
        ...prev,
        username: storedUser || "",
        email: storedEmail || "",
      }));
    }
  }, []);

  const handleSelect = (field, value) => {
    setFormData((prev) => {
      if (Array.isArray(prev[field])) {
        const exists = prev[field].includes(value);
        return {
          ...prev,
          [field]: exists
            ? prev[field].filter((v) => v !== value)
            : [...prev[field], value],
        };
      }
      return { ...prev, [field]: value };
    });
  };

  const handleImageUpload = (e) => {
  const files = Array.from(e.target.files).slice(0, 5); // limit to 5 images
  const previews = files.map((file) => URL.createObjectURL(file));
  setFormData((prev) => ({
    ...prev,
    referenceImages: files, // store actual files for upload
    previews, // store previews separately
  }));
};


  const handleSubmit = async () => {
  try {
    const formDataToSend = new FormData();

    formDataToSend.append("username", formData.username);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("sqft", formData.sqft);
    formDataToSend.append("style", formData.style);
    formDataToSend.append("contact", formData.contact);
    formDataToSend.append("selectedRooms", JSON.stringify(formData.rooms));
    formDataToSend.append("selectedUnits", JSON.stringify(formData.units));

    formData.referenceImages.forEach((file) => {
      formDataToSend.append("referenceImages", file);
    });

    const response = await fetch("http://localhost:5000/api/estimate", {
      method: "POST",
      body: formDataToSend, // no headers here, FormData sets them automatically
    });

    if (!response.ok) throw new Error("Failed to submit estimate");

    await response.json();
    setStep(8); // ✅ Go to thank-you screen
  } catch (error) {
    console.error("Error:", error);
    alert("❌ Something went wrong. Please try again later.");
  }
};


  return (
    <section className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white flex items-center justify-center py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl w-full space-y-10 text-center"
      >
        {step === 0 && (
          <>
            <motion.h1
              className="text-4xl md:text-5xl font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Want to know how much your dream interiors will cost?
            </motion.h1>
            <p className="text-lg text-gray-300">
              Get a quick estimate in just a few clicks — no commitments, just inspiration.
            </p>
            <Button
              size="lg"
              className="mt-6 bg-white text-black hover:scale-105 transition-transform"
              onClick={() => setStep(1)}
            >
              Start Estimation
            </Button>
          </>
        )}

        {/* Step 1: User Info */}
        {step === 1 && (
          <motion.div className="space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-3xl">Your Details</h2>
            <Input
              placeholder="Name"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="bg-transparent border border-gray-500"
            />
            <Input
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-transparent border border-gray-500"
            />
            <Button onClick={() => setStep(2)}>Next</Button>
          </motion.div>
        )}

        {/* Step 2: Select Rooms */}
        {step === 2 && (
          <>
            <h2 className="text-3xl mb-6">Select the Spaces to Design</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {roomOptions.map((room) => (
                <Card
                  key={room.name}
                  className={`cursor-pointer border-2 ${
                    formData.rooms.includes(room.name)
                      ? "border-white"
                      : "border-gray-700"
                  }`}
                  onClick={() => handleSelect("rooms", room.name)}
                >
                  <img src={room.img} alt={room.name} className="h-28 w-full object-cover" />
                  <p className="py-2 text-sm">{room.name}</p>
                </Card>
              ))}
            </div>
            <Button onClick={() => setStep(3)}>Next</Button>
          </>
        )}

        {/* Step 3: Select Units */}
        {step === 3 && (
          <>
            <h2 className="text-3xl mb-6">Choose Units to Design</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {unitOptions.map((unit) => (
                <Card
                  key={unit.name}
                  className={`cursor-pointer border-2 ${
                    formData.units.includes(unit.name)
                      ? "border-white"
                      : "border-gray-700"
                  }`}
                  onClick={() => handleSelect("units", unit.name)}
                >
                  <img src={unit.img} alt={unit.name} className="h-28 w-full object-cover" />
                  <p className="py-2 text-sm">{unit.name}</p>
                </Card>
              ))}
            </div>
            <Button onClick={() => setStep(4)}>Next</Button>
          </>
        )}

        {/* Step 4: Sqft Input */}
        {step === 4 && (
          <>
            <h2 className="text-3xl mb-6">Approximate Area (in sq.ft)</h2>
            <Input
              type="number"
              placeholder="e.g. 1200"
              value={formData.sqft}
              onChange={(e) => setFormData({ ...formData, sqft: e.target.value })}
              className="bg-transparent border border-gray-500"
            />
            <Button onClick={() => setStep(5)}>Next</Button>
          </>
        )}

        {/* Step 5: Design Style */}
        {step === 5 && (
          <>
            <h2 className="text-3xl mb-6">Choose Your Design Style</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {styleOptions.map((style) => (
                <Card
                  key={style.name}
                  className={`cursor-pointer border-2 ${
                    formData.style === style.name
                      ? "border-white"
                      : "border-gray-700"
                  }`}
                  onClick={() => handleSelect("style", style.name)}
                >
                  <img src={style.img} alt={style.name} className="h-28 w-full object-cover" />
                  <p className="py-2 text-sm">{style.name}</p>
                </Card>
              ))}
            </div>
            <Button onClick={() => setStep(6)}>Next</Button>
          </>
        )}

        {/* Step 6: Reference Images */}
        {step === 6 && (
  <>
    <h2 className="text-3xl mb-4">Add Reference Images (Optional)</h2>
    <p className="text-gray-300 mb-4">
      You can upload up to 5 images to help us understand your preferences better.
    </p>

    {/* File Input */}
    <input
      type="file"
      accept="image/*"
      multiple
      onChange={handleImageUpload}
      className="mb-4 cursor-pointer"
    />

    {/* Image Previews */}
    <div className="flex flex-wrap gap-4 justify-center">
      {(formData.previews || []).map((src, idx) => (
        <img
          key={idx}
          src={src}
          alt={`reference-${idx}`}
          className="h-24 w-24 object-cover rounded-lg border border-gray-600"
        />
      ))}
    </div>

    <Button onClick={() => setStep(7)}>Next</Button>
  </>
)}


        {/* Step 7: Contact */}
        {step === 7 && (
          <>
            <h2 className="text-3xl mb-6">Almost Done!</h2>
            <p className="text-gray-300 mb-4">
              Please share your contact number so our team can reach out with your cost estimate.
            </p>
            <Input
              type="tel"
              placeholder="Contact Number"
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              className="bg-transparent border border-gray-500"
            />
            <Button className="mt-4" onClick={handleSubmit}>
              Submit
            </Button>
          </>
        )}

        {/* Step 8: Thank You Screen */}
        {step === 8 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6 text-center"
          >
            <h2 className="text-4xl font-semibold text-green-400">
              🎉 Thank You!
            </h2>
            <p className="text-lg text-gray-300">
              Thanks for contacting us! Our team will get in touch with you shortly with your estimate details.
            </p>
            <Button
              className="mt-4"
              onClick={() => {
                setStep(0);
                setFormData({
                  username: "",
                  email: "",
                  rooms: [],
                  units: [],
                  sqft: "",
                  style: "",
                  contact: "",
                  referenceImages: [],
                });
              }}
            >
              Back to Home
            </Button>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}

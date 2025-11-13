import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";

const roomOptions = [
  { name: "Living Room", img: "https://homedesigns.ai/go/wp-content/uploads/2024/05/minimalist-living-room.png" },
  { name: "Bedroom",    img: "https://www.decorpot.com/images/1424188992stylish-bedroom-decor-and-interior-tips.jpg" },
  { name: "Kids Room",  img: "https://lefreddo.com/wp-content/uploads/2021/01/kids-room-wall-decor-ideas.jpg" },
  { name: "Bathroom",   img: "https://i.pinimg.com/564x/b6/7e/29/b67e299b5056aed7670acd30a9705df8.jpg" },
  { name: "Toilet",     img: "https://images.livspace-cdn.com/w:3840/plain/https://d3gq2merok8n5r.cloudfront.net/abhinav/ond-1634120396-Obfdc/jas-2025-1760068889-zkLop/bathroom-1760072958-sPVu6/br-5-1760072970-Hdlao.jpg" },
  { name: "Drawing Room", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHnhUXPhOfWBQxinC2cdgHFXi9zX_YS9qUwA&s" },
  { name: "Dry Balcony",  img: "https://media.designcafe.com/wp-content/uploads/2021/09/09093747/laundry-room-design-in-balcony.jpg" }
];

const unitOptions = [
  { name: "TV Unit",              img: "https://homzinterio.in/wp-content/uploads/2025/06/Scandinavian-Modern-TV-Unit-Design.webp" },
  { name: "Kitchen Trolley",       img: "https://www.asenseinterior.com/assets/uploads/bcc296bdb114899353646713858d6ed3.jpg" },
  { name: "Cupboard",             img: "https://images.woodenstreet.de/image/cache/data/wardrobes-mdf/zyra-4-door-wardrobe-without-mirror-gothic-grey-classic-oak-finish/new-logo/1-750x650.jpg" },
  { name: "Bed",                  img: "https://woodentwist.com/cdn/shop/products/untitled.1274.jpg?v=1743288748" },
  { name: "Shoe Rack",            img: "https://www.squaro.in/cdn/shop/files/3f62913981fdb4a71cc979bcbb8eb19a_326d8bfc-c74f-43af-917c-d4e0b12bf280.jpg?v=1723968794" },
  { name: "Mirror Unit",          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq4d8HSS5GeR_7viu2MzTS1UDLuH6x6SvHjw&s" },
  { name: "Washbasin Counter",    img: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=400&q=80" },

  // **NEW ADDITIONS**
  { name: "Dining Table & Chairs", img: "https://www.decornation.in/wp-content/uploads/2020/03/solid-wood-dining-table-2.jpg" },
  { name: "Wardrobe",             img: "https://www.decorpot.com/images/152739515815-stunning-sliding-door-wardrobe-designs-2023-for-your-bedroom.jpg" },
  { name: "Sofa",   img: "https://images.woodenstreet.de/image/cache/data/fabric-sofa/Mellisa-fabric-sofa/new-logo/3-seater/teak/1-750x650.jpg" },
  { name: "Office Desk Unit",     img: "https://images-cdn.ubuy.co.in/677455f80c358723b03438b3-71-inch-large-simple-computer-desk.jpg" }
];

const styleOptions = [
  { name: "Modern",        img: "https://www.ortalheat.com/hubfs/Corner%20RS%20110H%20Design%20Orly%20Dekter%2C%20Footage%20by%20Oded%20Smadar%206.jpg" },
  { name: "Classical",     img: "https://www.cyruscrafts.com/img/cms/blog/classic-interior-design/classic-home-design.jpg" },
  { name: "Contemporary",  img: "https://www.andacademy.com/resources/wp-content/uploads/2024/05/image1.webp" },

  // **NEW ADDITIONS**
  { name: "Minimalist",    img: "https://www.andacademy.com/resources/wp-content/uploads/2024/04/2-1.webp" },
  { name: "Industrial",    img: "https://cdn.prod.website-files.com/6334a8d89862a1cc15eae9e1/64c962af89055d7b83721cf6_18cf8cfa.jpeg" },
  { name: "Scandinavian",  img: "https://assets.vogue.com/photos/675acd5e1e16d14435474635/master/w_2560%2Cc_limit/GettyImages-1436398636.jpg" },
  { name: "Luxurious",     img: "https://chiedesign.in/wp-content/uploads/2022/05/Luxury-Interior-Design-Living-Room-1080x675.jpg" }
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
                  className={`cursor-pointer border-1.5 ${
                    formData.rooms.includes(room.name)
                      ? "border-white"
                      : "border-gray-700"
                  }`}
                  onClick={() => handleSelect("rooms", room.name)}
                >
                  <img src={room.img} alt={room.name} className="h-40 w-full object-cover" />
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
                  <img src={unit.img} alt={unit.name} className="h-32 w-full object-cover" />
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
                  <img src={style.img} alt={style.name} className="h-32 w-full object-cover" />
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

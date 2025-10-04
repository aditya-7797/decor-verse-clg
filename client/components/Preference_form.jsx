// RequirementsPage.jsx
// http://localhost:5000/api/requirements/submit

import { useState, useEffect } from "react";
import { Button } from "./ui/button.jsx";
import Navigation from "./Navigation.jsx";

export default function RequirementsPage() {
  const [step, setStep] = useState(0);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [moodboards, setMoodboards] = useState([]);
  const [units, setUnits] = useState([]);
  const [contactNo, setContactNo] = useState("");
  const [siteLocation, setSiteLocation] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));
    if (userData) {
      setUsername(userData.name || "Guest");
      setEmail(userData.email || "");
    }
  }, []);

  const moodboardOptions = [
    { name: "Modern", img: "../src/assets/Modern.jpg" },
    { name: "Classic", img: "/images/moodboard-classic.jpg" },
    { name: "Minimalist", img: "/images/moodboard-minimalist.jpg" },
  ];

  const unitOptions = [
    { name: "Kitchen", img: "/images/unit-kitchen.jpg" },
    { name: "Bedroom", img: "/images/unit-bedroom.jpg" },
    { name: "Living Room", img: "/images/unit-living.jpg" },
  ];

  const toggleSelection = (value, list, setList) => {
    if (list.includes(value)) {
      setList(list.filter((item) => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  const handleSubmit = async () => {
    const payload = {
      username,
      email,
      contactNo,
      siteLocation,
      notes,
      moodboards,
      units,
    };

    try {
      await fetch("http://localhost:5000/api/requirements/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error("Error submitting requirements:", err);
    }
    setStep(step + 1);
  };

  return (
    <>
      <Navigation />
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
        <div className="max-w-2xl w-full bg-white p-8 rounded-xl shadow-lg text-center">
          {/* Slide 0: Welcome */}
          {step === 0 && (
            <div>
              <h2 className="text-3xl font-semibold mb-4">
                Welcome, {username}!
              </h2>
              <p className="mb-6 text-gray-600">
                Let’s get started with your requirements.
              </p>
              <Button size="lg" onClick={() => setStep(1)}>
                Start
              </Button>
            </div>
          )}

          {/* Slide 1: Moodboards */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-semibold mb-4">
                Choose your favorite Moodboards
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {moodboardOptions.map((m) => (
                  <div
                    key={m.name}
                    onClick={() =>
                      toggleSelection(m.name, moodboards, setMoodboards)
                    }
                    className={`cursor-pointer border rounded-lg p-2 ${
                      moodboards.includes(m.name)
                        ? "border-primary bg-primary/10"
                        : "border-gray-300"
                    }`}
                  >
                    <img
                      src={m.img}
                      alt={m.name}
                      className="w-full h-32 object-cover rounded"
                    />
                    <p className="mt-2 font-medium">{m.name}</p>
                  </div>
                ))}
              </div>
              <Button className="mt-6" onClick={() => setStep(2)}>
                Next
              </Button>
            </div>
          )}

          {/* Slide 2: Units */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-semibold mb-4">
                Select the Units you want
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {unitOptions.map((u) => (
                  <div
                    key={u.name}
                    onClick={() => toggleSelection(u.name, units, setUnits)}
                    className={`cursor-pointer border rounded-lg p-2 ${
                      units.includes(u.name)
                        ? "border-primary bg-primary/10"
                        : "border-gray-300"
                    }`}
                  >
                    <img
                      src={u.img}
                      alt={u.name}
                      className="w-full h-32 object-cover rounded"
                    />
                    <p className="mt-2 font-medium">{u.name}</p>
                  </div>
                ))}
              </div>
              <Button className="mt-6" onClick={() => setStep(3)}>
                Next
              </Button>
            </div>
          )}

          {/* Slide 3: Contact Details */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-semibold mb-4">
                Share your contact details
              </h2>
              <input
                type="text"
                placeholder="Contact Number"
                value={contactNo}
                onChange={(e) => setContactNo(e.target.value)}
                className="w-full border p-2 mb-3 rounded"
              />
              <input
                type="text"
                placeholder="Site Location"
                value={siteLocation}
                onChange={(e) => setSiteLocation(e.target.value)}
                className="w-full border p-2 mb-3 rounded"
              />
              <textarea
                placeholder="Additional Notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full border p-2 mb-3 rounded"
              />
              <Button className="mt-4" onClick={handleSubmit}>
                Submit
              </Button>
            </div>
          )}

          {/* Slide 4: Thank You */}
          {step === 4 && (
            <div>
              <h2 className="text-2xl font-semibold mb-4">
                Our team will contact you in the next 20 mins.
              </h2>
              <p className="text-lg">Thank You!</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AdminEstimateRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/estimate");
      setRequests(res.data);
    } catch (error) {
      console.error("Error fetching estimates:", error);
    }
  };

  const downloadImage = (imgData, index) => {
    const blob = new Blob([new Uint8Array(imgData.data)], {
      type: imgData.contentType,
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `reference_image_${index + 1}.jpg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="bg-white text-black min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-12 border-b-4 border-black inline-block pb-2">
          Estimate Requests
        </h1>

        {requests.length === 0 ? (
          <p className="text-center text-gray-600 italic">
            No estimate requests yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {requests.map((req) => (
              <div
                key={req._id}
                className="border border-black rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 bg-gray-50"
              >
                <h3 className="font-semibold text-xl mb-2">{req.username}</h3>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Email:</span>{" "}
                  <a
                    href={`mailto:${req.email}`}
                    className="text-blue-600 hover:underline"
                  >
                    {req.email}
                  </a>
                </p>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Phone:</span>{" "}
                  <a
                    href={`tel:${req.contact}`}
                    className="text-blue-600 hover:underline"
                  >
                    {req.contact}
                  </a>
                </p>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Style:</span> {req.style}
                </p>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Square Feet:</span> {req.sqft}
                </p>

                <p className="mt-2">
                  <span className="font-semibold">Selected Rooms:</span>{" "}
                  {req.selectedRooms?.join(", ")}
                </p>

                <p className="mt-1">
                  <span className="font-semibold">Selected Units:</span>{" "}
                  {req.selectedUnits?.join(", ")}
                </p>

                {/* 🖼️ Reference Images */}
                {/* 🖼️ Reference Images */}
                {req.referenceImages?.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-semibold mb-2">Reference Images:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {req.referenceImages.map((img, idx) => {
                        // Convert image binary data → Base64 safely
                        const base64String = btoa(
                          new Uint8Array(img.data.data).reduce(
                            (data, byte) => data + String.fromCharCode(byte),
                            ""
                          )
                        );

                        // Create the display URL
                        const imageUrl = `data:${img.contentType};base64,${base64String}`;

                        // Click handler for download
                        const handleDownload = () => {
                          const link = document.createElement("a");
                          link.href = imageUrl;
                          link.download = `reference_image_${idx + 1}.${
                            img.contentType.split("/")[1]
                          }`;
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                        };

                        return (
                          <div
                            key={idx}
                            className="border rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition"
                            onClick={handleDownload}
                          >
                            <img
                              src={imageUrl}
                              alt={`Reference ${idx + 1}`}
                              className="w-full h-32 object-cover"
                            />
                            <p className="text-xs text-center text-gray-500 py-1">
                              Click to Download
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <p className="text-sm text-gray-500 mt-4">
                  {new Date(req.date).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

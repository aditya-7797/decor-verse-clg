import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AllContacts() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/contact");
      setContacts(res.data);
    } catch (error) {
      console.error("Error fetching contacts:", error);
    }
  };

  return (
    <main className="bg-white text-black min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-12 border-b-4 border-black inline-block pb-2">
          Contact Requests
        </h1>

        {contacts.length === 0 ? (
          <p className="text-center text-gray-600 italic">
            No contact requests yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {contacts.map((c) => (
              <div
                key={c._id}
                className="border border-black rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 bg-gray-50"
              >
                <h3 className="font-semibold text-xl mb-2">{c.name}</h3>

                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Email:</span>{" "}
                  <a
                    href={`mailto:${c.email}`}
                    className="text-blue-600 hover:underline"
                  >
                    {c.email}
                  </a>
                </p>

                {c.phone && (
                  <p className="text-gray-700 mb-1">
                    <span className="font-semibold">Phone:</span>{" "}
                    <a
                      href={`tel:${c.phone}`}
                      className="text-blue-600 hover:underline"
                    >
                      {c.phone}
                    </a>
                  </p>
                )}

                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Subject:</span> {c.subject}
                </p>

                <p className="text-gray-800 italic mb-4">“{c.message}”</p>

                <p className="text-sm text-gray-500">
                  {new Date(c.date).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

import { useState } from "react";
import axios from "axios";
import { QRCodeCanvas } from "qrcode.react";
import toast from "react-hot-toast";
import React from 'react';

export default function CreateEvent() {
  const [form, setForm] = useState({
    eventName: "",
    address: "",
    phoneNumber: "",
    eventStartTime: ""
  });
  const [eventId, setEventId] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ❗ SAME VALIDATION — NOT TOUCHED
    if (!Object.values(form).every(Boolean)) {
      toast.error("All fields are required");
      return;
    }

    const res = await axios.post(
      "http://localhost:5000/api/events/create",
      form
    );

    setEventId(res.data._id);
    toast.success("Event created successfully");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-96 space-y-3"
      >
        <h2 className="text-xl font-bold">Create Event</h2>

        {/* SAME INPUTS — NOT CHANGED */}
        <input
          placeholder="Event Name"
          className="w-full border p-2 rounded"
          onChange={(e) =>
            setForm({ ...form, eventName: e.target.value })
          }
        />

        <input
          placeholder="Address"
          className="w-full border p-2 rounded"
          onChange={(e) =>
            setForm({ ...form, address: e.target.value })
          }
        />

        <input
          placeholder="Phone Number"
          className="w-full border p-2 rounded"
          onChange={(e) =>
            setForm({ ...form, phoneNumber: e.target.value })
          }
        />

        <input
          type="datetime-local"
          className="w-full border p-2 rounded"
          onChange={(e) =>
            setForm({ ...form, eventStartTime: e.target.value })
          }
        />

        <button className="bg-blue-500 text-white w-full p-2 rounded">
          Create Event
        </button>

        {/* ✅ ONLY QR PART FIXED */}
        {eventId && (
          <div className="mt-4 text-center">
            <QRCodeCanvas
              value={`http://192.168.43.1:5173/scan/${eventId}`}
              size={180}
            />
            <p className="text-sm mt-2">Scan this QR</p>
          </div>
        )}
      </form>
    </div>
  );
}

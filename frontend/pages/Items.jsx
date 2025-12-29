import React, { useState } from "react";
import axios from "axios";

export default function Items() {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3001/items",
        { name, quantity },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(`Item "${response.data.name}" added successfully! ✅`);
      setName("");
      setQuantity(1);
    } catch (error) {
      setMessage("Error adding item. Please try again ❌");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white/80 backdrop-blur rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Create New Item
      </h2>

      {message && (
        <p className="mb-4 text-pink-600 font-semibold">
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Item Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-300 rounded px-4 py-2"
          required
        />

        <input
          type="number"
          min="1"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="border border-gray-300 rounded px-4 py-2"
          required
        />

        <button
          type="submit"
          className="bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition"
        >
          Create Item
        </button>
      </form>
    </div>
  );
}

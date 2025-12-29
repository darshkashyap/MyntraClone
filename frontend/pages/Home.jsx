import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full">
     
      <section className="py-24 text-center">
        <h1 className="text-5xl font-extrabold text-gray-900">
          Welcome to MyntraClone
        </h1>

        <p className="mt-4 text-lg text-gray-700">
          Fashion that fits your style
        </p>

        <div className="mt-10">
          <Link
            to="/items"
            className="inline-block bg-gray-900 text-white px-8 py-3 rounded-full hover:bg-gray-800 transition"
          >
            View All Items
          </Link>
        </div>
      </section>
    </div>
  );
}

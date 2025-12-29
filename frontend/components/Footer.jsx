import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-4">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-2">
        <p className="text-sm">&copy; {new Date().getFullYear()} MyntraClone</p>
        <span className="hidden md:inline mx-2">•</span>
        <p className="text-sm">Built by Darsh Kashyap</p>
      </div>
    </footer>
  );
}

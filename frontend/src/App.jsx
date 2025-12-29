import React from "react";
import { Routes, Route } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Home from "../pages/Home";
import Items from "../pages/Items";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import "./App.css";

function App() {
  return (
    <div className="app-container flex flex-col min-h-screen">
      <Header />

      <main className="grow w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/items" element={<Items />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;

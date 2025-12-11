// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

// Navigation
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";          // ⭐ NEW HOME PAGE
import Dashboard from "./pages/Dashboard";
import CreateEvent from "./pages/CreateEvent";
import Rooms from "./pages/Rooms";
import Volunteers from "./pages/Volunteers";
import Conflicts from "./pages/Conflicts";
import AIPage from "./pages/AIPage";

export default function App() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar />

      <Routes>
        {/* ⭐ NEW DEFAULT HOME PAGE */}
        <Route path="/" element={<Home />} />

        {/* MAIN FEATURES */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create" element={<CreateEvent />} />

        {/* EXTRA PAGES */}
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/volunteers" element={<Volunteers />} />
        <Route path="/conflicts" element={<Conflicts />} />
        <Route path="/ai" element={<AIPage />} />
      </Routes>
    </div>
  );
}

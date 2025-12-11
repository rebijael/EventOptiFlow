// src/pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const nav = useNavigate();

  return (
    <div className="home-container">
      <h1 className="home-title">EventOptiFlow</h1>
      <p className="home-subtitle">Smart Resource & Facility Optimization for Events ✨</p>

      <div className="home-buttons">
        <button onClick={() => nav("/dashboard")}>Go to Dashboard</button>
        <button onClick={() => nav("/create")}>Create Event</button>
        <button onClick={() => nav("/rooms")}>Rooms</button>
        <button onClick={() => nav("/volunteers")}>Volunteers</button>
        <button onClick={() => nav("/conflicts")}>Conflicts</button>
        <button onClick={() => nav("/ai")}>AI Helper</button>
      </div>
    </div>
  );
}

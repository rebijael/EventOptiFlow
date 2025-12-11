import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">EventOptiFlow</div>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/create">Create Event</Link>
        <Link to="/rooms">Rooms</Link>
        <Link to="/volunteers">Volunteers</Link>
        <Link to="/conflicts">Conflicts</Link>
        <Link to="/ai">AI Helper</Link>
      </div>
    </nav>
  );
}

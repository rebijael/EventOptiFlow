// src/pages/Volunteers.jsx
import React, { useEffect, useState } from "react";
import { listVolunteers } from "../utils/api";

export default function Volunteers() {
  const [volunteers, setVolunteers] = useState([]);

  useEffect(() => {
    (async () => setVolunteers(await listVolunteers()))();
  }, []);

  return (
    <div className="page">
      <h2>Volunteers</h2>

      {volunteers.map(v => (
        <div className="card" key={v.id}>
          <div className="card-header">Volunteer</div>

          <div style={{ fontSize: 18, fontWeight: 600 }}>
            {v.name}
          </div>

          <div className="subtitle">{v.role}</div>
        </div>
      ))}
    </div>
  );
}

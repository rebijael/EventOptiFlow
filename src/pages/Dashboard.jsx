// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { listEvents } from "../utils/api";

export default function Dashboard() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    (async () => setEvents(await listEvents()))();
  }, []);

  return (
    <div className="page">
      <h2>Dashboard</h2>

      {events.map(ev => (
        <div className="card" key={ev.id}>
          <div className="card-header">{ev.status}</div>

          <div style={{ fontSize: 18, fontWeight: 600 }}>{ev.name}</div>

          <div className="subtitle">
            {ev.date} · {ev.time_start}–{ev.time_end}
          </div>

          <div style={{ marginTop: 8 }}>
            Room: <strong>{ev.room_assigned}</strong>
          </div>
        </div>
      ))}
    </div>
  );
}

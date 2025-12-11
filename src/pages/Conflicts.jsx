// src/pages/Conflicts.jsx
import React, { useEffect, useState } from "react";
import { listRooms, listResources, listAllEvents } from "../utils/api";
import { detectConflicts } from "../utils/api";

export default function Conflicts() {
  const [events, setEvents] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [resources, setResources] = useState([]);

  useEffect(() => {
    (async () => {
      setEvents(await listAllEvents());
      setRooms(await listRooms());
      setResources(await listResources());
    })();
  }, []);

  return (
    <div className="page">
      <h2>Conflict Checker</h2>

      {events.map(ev => (
        <div className="card" key={ev.id}>
          <div className="card-header">Event</div>

          <div style={{ fontSize: 18, fontWeight: 600 }}>{ev.name}</div>

          <div className="subtitle">
            {ev.date} · {ev.time_start}–{ev.time_end}
          </div>

          <div style={{ marginTop: 12 }}>
            <strong>Room:</strong> {ev.room_assigned}
          </div>
        </div>
      ))}
    </div>
  );
}

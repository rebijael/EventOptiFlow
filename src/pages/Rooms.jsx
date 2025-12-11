// src/pages/Rooms.jsx
import React, { useEffect, useState } from "react";
import { listRooms } from "../utils/api";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    (async () => setRooms(await listRooms()))();
  }, []);

  return (
    <div className="page">
      <h2>Rooms</h2>

      {rooms.map(room => (
        <div className="card" key={room.id}>
          <div className="card-header">Room Details</div>

          <div style={{ fontSize: 18, fontWeight: 600 }}>{room.name}</div>
          <div className="subtitle">Capacity: {room.capacity}</div>

          <div style={{ marginTop: 10 }}>
            <strong>Unavailable Slots:</strong>
            <ul>
              {room.unavailable?.length ? (
                room.unavailable.map((u, i) => (
                  <li key={i}>
                    {u.date} · {u.start}–{u.end}
                  </li>
                ))
              ) : (
                <div className="subtitle">No bookings</div>
              )}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

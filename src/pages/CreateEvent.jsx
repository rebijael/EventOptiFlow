// src/pages/CreateEvent.jsx
import React, { useEffect, useState } from "react";
import { createEvent, listRooms, listResources, addRoomUnavailable } from "../utils/api";
import { selectRoom, checkResources } from "../utils/allocator";

export default function CreateEvent() {
  const [rooms, setRooms] = useState([]);
  const [resources, setResources] = useState([]);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    date: "",
    time_start: "",
    time_end: "",
    expected_people: "",
    resources_needed: []
  });

  useEffect(() => {
    (async () => {
      setRooms(await listRooms());
      setResources(await listResources());
    })();
  }, []);

  function handleResourceChange(id, qty) {
    const next = form.resources_needed.filter(r => r.id !== id);
    if (qty > 0) next.push({ id, qty: Number(qty) });
    setForm({ ...form, resources_needed: next });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("Checking availability...");

    const room = selectRoom(rooms, {
      expected_people: Number(form.expected_people),
      date: form.date,
      time_start: form.time_start,
      time_end: form.time_end
    });

    if (!room) return setMessage("No suitable room available.");

    const resCheck = checkResources(resources, form.resources_needed, form.date);
    if (!resCheck.ok) return setMessage(`Resource error: ${resCheck.problem}`);

    const eventObj = {
      name: form.name,
      date: form.date,
      time_start: form.time_start,
      time_end: form.time_end,
      expected_people: Number(form.expected_people),
      room_assigned: room.id,
      resources_needed: form.resources_needed,
      volunteers_assigned: [],
      status: "scheduled",
      createdAt: new Date().toISOString()
    };

    try {
      const id = await createEvent(eventObj);

      await addRoomUnavailable(room.id, {
        date: form.date,
        start: form.time_start,
        end: form.time_end,
        eventId: id
      });

      setMessage(`Event created! Room "${room.name}" reserved.`);
    } catch (err) {
      console.error(err);
      setMessage("Error creating event.");
    }
  }

  return (
    <div className="page">
      <h2>Create Event</h2>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 20 }}>
        
        <div className="card">
          <label>Event Name</label>
          <input
            value={form.name}
            required
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div className="card">
          <label>Date</label>
          <input
            type="date"
            required
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
          />
        </div>

        <div className="card" style={{ display: "flex", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <label>Start Time</label>
            <input
              type="time"
              required
              value={form.time_start}
              onChange={e => setForm({ ...form, time_start: e.target.value })}
            />
          </div>

          <div style={{ flex: 1 }}>
            <label>End Time</label>
            <input
              type="time"
              required
              value={form.time_end}
              onChange={e => setForm({ ...form, time_end: e.target.value })}
            />
          </div>
        </div>

        <div className="card">
          <label>Expected People</label>
          <input
            type="number"
            required
            value={form.expected_people}
            onChange={e => setForm({ ...form, expected_people: e.target.value })}
          />
        </div>

        <div className="card">
          <label>Resources</label>
          {resources.map(r => (
            <div
              key={r.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "6px 0",
                borderBottom: "1px solid #eee"
              }}
            >
              <div>
                <strong>{r.name}</strong>
                <div className="subtitle">Total: {r.total_quantity}</div>
              </div>

              <input
                type="number"
                min="0"
                placeholder="0"
                onBlur={e => handleResourceChange(r.id, Number(e.target.value))}
                style={{ width: 70 }}
              />
            </div>
          ))}
        </div>

        <button type="submit">Create Event</button>
      </form>

      {message && (
        <div className="card" style={{ marginTop: 20, background: "#b8eedc" }}>
          {message}
        </div>
      )}
    </div>
  );
}

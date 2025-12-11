// src/pages/AIPage.jsx
import React, { useEffect, useState } from "react";
import AIHelper from "../components/AIHelper";
import { listRooms, listResources } from "../utils/api";

export default function AIPage() {
  const [rooms, setRooms] = useState([]);
  const [resources, setResources] = useState([]);

  useEffect(() => {
    (async () => {
      setRooms(await listRooms());
      setResources(await listResources());
    })();
  }, []);

  return (
    <div className="page">
      <h2>AI Assistant</h2>
      <div className="card">
        <AIHelper rooms={rooms} resources={resources} />
      </div>
    </div>
  );
}

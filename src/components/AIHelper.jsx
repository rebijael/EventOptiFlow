// src/components/AIHelper.jsx
import React, { useState } from "react";

export default function AIHelper({ rooms, resources }) {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  function generateLocalAIResponse(question) {
    // Very simple heuristic = free & offline
    const roomNames = rooms.map(r => r.name + " (" + r.capacity + ")").join(", ");
    const resourceNames = resources.map(r => r.name + " (" + r.total_quantity + ")").join(", ");

    return `
This is a smart scheduling suggestion:

🧩 Rooms available:
${roomNames || "No rooms found"}

📦 Resources available:
${resourceNames || "No resources found"}

💡 Based on your question:
"${question}"

A recommended event setup:
- Suggested duration: 2–3 hours
- Use the room with the closest capacity match
- Choose a time slot between 9 AM – 4 PM for best availability
- Ensure no overlapping bookings using the Conflict Checker
- If expected attendees > room capacity, split sessions or pick a bigger room
- Allocate resources with at least 10% buffer

(This response is generated locally without API usage.)
    `;
  }

  async function askAI() {
    if (!prompt.trim()) return;

    setLoading(true);
    setAnswer("");

    // ALWAYS use local fallback (free)
    const result = generateLocalAIResponse(prompt);
    setAnswer(result);

    setLoading(false);
  }

  return (
    <div style={{ background: "#fff", padding: 12, borderRadius: 8 }}>
      <h3>AI Assistant</h3>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Ask scheduling advice..."
        style={{ width: "100%", minHeight: 80 }}
      />

      <div style={{ marginTop: 8 }}>
        <button onClick={askAI} disabled={loading} style={{ padding: "8px 12px" }}>
          {loading ? "Thinking..." : "Ask AI"}
        </button>
      </div>

      <pre style={{ whiteSpace: "pre-wrap", marginTop: 12 }}>{answer}</pre>
    </div>
  );
}

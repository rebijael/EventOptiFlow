// src/utils/allocator.js

// Choose a room that fits capacity and has no conflicting unavailable blocks
export function selectRoom(rooms, event) {
  const candidates = (rooms || []).filter(room => {
    if (!room) return false;
    if ((room.capacity || 0) < (event.expected_people || 0)) return false;
    const unavailable = room.unavailable || [];
    for (const u of unavailable) {
      if ((u.date || "") !== event.date) continue;
      if (!(event.time_end <= u.start || event.time_start >= u.end)) {
        return false;
      }
    }
    return true;
  });
  if (!candidates.length) return null;
  candidates.sort((a, b) => (a.capacity - event.expected_people) - (b.capacity - event.expected_people));
  return candidates[0];
}

// Check resource availability (resources: array of docs, needs: [{id, qty}])
export function checkResources(resources, needs, date) {
  for (const need of needs) {
    const r = (resources || []).find(x => x.id === need.id);
    if (!r) return { ok: false, problem: `resource ${need.id} not found` };
    const booked = (r.booked || []).filter(b => b.date === date).reduce((s, b) => s + (b.quantity || 0), 0);
    if (booked + (need.qty || 0) > (r.total_quantity || 0)) {
      return { ok: false, problem: `not enough ${r.name || r.id}` };
    }
  }
  return { ok: true };
}

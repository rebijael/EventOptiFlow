// src/utils/api.js

import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  arrayUnion,
  query,
  where,
  getDoc,
  writeBatch,
  serverTimestamp
} from "firebase/firestore";

import { db } from "../firebase";

/* ============================================================
   BASIC CRUD HELPERS
   Collections:
   - events
   - rooms
   - resources
   - volunteers
   ============================================================ */

// Create event (simple version)
export async function createEvent(eventObj) {
  const col = collection(db, "events");
  const res = await addDoc(col, eventObj);
  return res.id;
}

export async function listEvents() {
  const col = collection(db, "events");
  const snap = await getDocs(col);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function listRooms() {
  const col = collection(db, "rooms");
  const snap = await getDocs(col);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function listResources() {
  const col = collection(db, "resources");
  const snap = await getDocs(col);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// Append an unavailable block to a room
export async function addRoomUnavailable(roomId, block) {
  const rdoc = doc(db, "rooms", roomId);
  await updateDoc(rdoc, {
    unavailable: arrayUnion(block)
  });
}

// Get any doc by id
export async function getDocById(collectionName, id) {
  const d = doc(db, collectionName, id);
  const snap = await getDoc(d);
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

/* ============================================================
   ATOMIC EVENT CREATION (EVENT + ROOM BLOCK + RESOURCES)
   ============================================================ */

export async function createEventWithAllocations(eventObj, roomId, roomBlock, resourceBookings) {
  const batch = writeBatch(db);

  // Create new event doc ref
  const eventsCol = collection(db, "events");
  const eventRef = doc(eventsCol); // auto-ID
  const eventId = eventRef.id;

  // event data with timestamp
  const eventData = {
    ...eventObj,
    createdAt: serverTimestamp(),
    eventId
  };
  batch.set(eventRef, eventData);

  // Room block update
  const roomRef = doc(db, "rooms", roomId);
  const roomBlockWithId = { ...roomBlock, eventId };
  batch.update(roomRef, {
    unavailable: arrayUnion(roomBlockWithId)
  });

  // Resource bookings
  for (const rb of resourceBookings || []) {
    const resRef = doc(db, "resources", rb.id);
    const bookingEntry = { ...rb.booking, eventId };
    batch.update(resRef, {
      booked: arrayUnion(bookingEntry)
    });
  }

  // Commit all
  await batch.commit();
  return eventId;
}

/* ============================================================
   VOLUNTEERS
   ============================================================ */

export async function createVolunteer(vol) {
  const col = collection(db, "volunteers");
  const res = await addDoc(col, vol);
  return res.id;
}

export async function listVolunteers() {
  const col = collection(db, "volunteers");
  const snap = await getDocs(col);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

/* ============================================================
   CONFLICT DETECTION
   ============================================================ */

export async function listAllEvents() {
  const col = collection(db, "events");
  const snap = await getDocs(col);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// detect conflicts for a proposed event object
export function detectConflicts(events, rooms, resources, proposed) {
  const roomConflict = events.some(ev => {
    if (ev.room_assigned !== proposed.room_assigned) return false;
    if (ev.date !== proposed.date) return false;
    return !(proposed.time_end <= ev.time_start || proposed.time_start >= ev.time_end);
  });

  const resourceConflicts = [];
  for (const need of proposed.resources_needed || []) {
    const r = resources.find(x => x.id === need.id);
    if (!r) continue;

    const booked = (r.booked || [])
      .filter(b => b.date === proposed.date)
      .reduce((s, b) => s + (b.quantity || 0), 0);

    const avail = (r.total_quantity || 0) - booked;

    if (need.qty > avail) {
      resourceConflicts.push({
        resourceId: need.id,
        need: need.qty,
        available: avail
      });
    }
  }

  return { roomConflict, resourceConflicts };
}

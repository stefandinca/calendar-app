"use client";

import { useEffect, useState } from "react";
import Calendar from "../../components/Calendar";

export default function AdminPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const auth = localStorage.getItem("admin-auth");
    if (!auth) window.location.href = "/admin/login";

    fetch("/api/events")
      .then((res) => res.json())
      .then((data) => setEvents(data));
  }, []);

  const handleEventClick = (clickInfo) => {
    const id = clickInfo.event.id;
    const newTitle = prompt("Edit event title:", clickInfo.event.title);
    if (newTitle) {
      fetch("/api/events", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, title: newTitle }),
      }).then(() => window.location.reload());
    }
  };

  return (
    <div className="min-h-screen bg-egg-shell p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Admin Calendar</h1>
      <div className="bg-white rounded-xl shadow p-4">
        <Calendar events={events} editable={true} onEventClick={handleEventClick} />
      </div>
    </div>
  );
}

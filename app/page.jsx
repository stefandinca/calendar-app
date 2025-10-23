"use client";

import { useEffect, useState } from "react";
import Calendar from "../components/Calendar";

export default function PublicPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("/api/events?public=true")
      .then((res) => res.json())
      .then((data) => setEvents(data));
  }, []);

  return (
    <div className="min-h-screen bg-egg-shell p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Available Schedule</h1>
      <div className="bg-white rounded-xl shadow p-4">
        <Calendar events={events} editable={false} />
      </div>
    </div>
  );
}

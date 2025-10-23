// components/Calendar.jsx

"use client";

import React, { useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";

export default function Calendar() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("/api/events")
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch((err) => console.error("Error loading events:", err));
  }, []);

  return (
    <div className="min-h-screen bg-[#f0ead6] flex flex-col items-center p-6">
      <h1 className="text-3xl font-semibold text-gray-800 mb-6">My Calendar</h1>

      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-md p-4">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="timeGridWeek"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay",
          }}
          events={events}
          eventColor="#3B82F6" // Tailwind blue-500
          eventTextColor="#ffffff"
          eventDisplay="block"
          eventClassNames="rounded-lg transition-transform transform hover:scale-105 hover:shadow-lg"
          height="auto"
        />
      </div>
    </div>
  );
}

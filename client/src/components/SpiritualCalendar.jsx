import React from 'react';

export default function SpiritualCalendar({ events = [] }) {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-heading text-shrineBlue mb-4">Spiritueller Kalender</h2>
      <ul>
        {events.map(ev => (
          <li key={ev._id} className="mb-2">
            <strong>{ev.title}</strong> — {new Date(ev.date).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}

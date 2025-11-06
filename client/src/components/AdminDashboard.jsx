import React from 'react';

export default function AdminDashboard({ reminders = [], deleteReminder = () => {} }) {
  return (
    <div className="min-h-screen p-8 bg-sand">
      <h1 className="text-4xl font-heading mb-8 text-center text-gold drop-shadow-lg">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reminders.map(r => (
          <div key={r._id} className="bg-white p-6 rounded-shrine shadow-shrine border-2 border-gold">
            <h2 className="text-xl font-heading">{r.title}</h2>
            <p className="text-shrineBlue">Datum: {new Date(r.date).toLocaleString()}</p>
            {r.whatsapp && <p>WhatsApp: {r.whatsapp}</p>}
            <div className="mt-3 flex gap-2">
              <button onClick={() => deleteReminder(r._id)}
                className="bg-red-600 text-white px-3 py-1 rounded-shrine hover:bg-red-800 transition">
                Löschen
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

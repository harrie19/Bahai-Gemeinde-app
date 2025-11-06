import React, { useState } from 'react';

export default function EventForm() {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [whatsapp, setWhatsapp] = useState('');

  const subscribePush = () => {
    console.log('Subscribe push (implement)');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Create event', { title, date, whatsapp });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="text" placeholder="Event Titel" value={title}
        onChange={e => setTitle(e.target.value)}
        className="w-full p-3 border-2 border-shrineBlue rounded-shrine shadow-sm focus:outline-none focus:ring-2 focus:ring-gold" />
      <input type="datetime-local" value={date}
        onChange={e => setDate(e.target.value)}
        className="w-full p-3 border-2 border-shrineBlue rounded-shrine shadow-sm focus:outline-none focus:ring-2 focus:ring-gold" />
      <input type="tel" placeholder="WhatsApp Nummer (+49...)" value={whatsapp}
        onChange={e => setWhatsapp(e.target.value)}
        className="w-full p-3 border-2 border-shrineBlue rounded-shrine shadow-sm focus:outline-none focus:ring-2 focus:ring-gold" />
      <div className="flex flex-col gap-2">
        <button type="button" onClick={subscribePush}
          className="w-full bg-shrineBlue text-white py-3 rounded-shrine hover:bg-shrineGreen transition">
          Push Subscription aktivieren
        </button>
        <button type="submit" className="w-full bg-gold text-white py-3 rounded-shrine hover:bg-shrineBlue transition">
          Event erstellen
        </button>
      </div>
    </form>
  );
}

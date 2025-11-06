import React from 'react';
import EventForm from '../components/EventForm';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-sand p-8 flex flex-col items-center">
      <h1 className="text-5xl font-heading mb-6 text-gold text-center drop-shadow-lg">
        Willkommen zur Bahá’í Community
      </h1>
      <p className="text-center text-shrineBlue mb-8 text-lg">
        Tägliche Inspiration & lokale Events
      </p>
      <div className="w-full max-w-lg p-6 bg-white rounded-shrine shadow-shrine border-4 border-gold">
        <EventForm />
      </div>
    </div>
  );
}

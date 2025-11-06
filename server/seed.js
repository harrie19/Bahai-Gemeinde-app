require('dotenv').config();
const mongoose = require('mongoose');
const Event = require('./models/Event');

async function run() {
  await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to DB for seeding');

  await Event.deleteMany({});

  const now = new Date();
  const inOneMinute = new Date(Date.now() + 60 * 1000);
  const inTenMinutes = new Date(Date.now() + 10 * 60 * 1000);

  const docs = [
    { title: 'Seed: Kurze Andacht', date: inOneMinute, whatsapp: null, note: 'Test-Reminder in ~1min' },
    { title: 'Seed: Gesprächsrunde', date: inTenMinutes, whatsapp: '+41 712345678', note: 'Demo Event' }
  ];
  await Event.insertMany(docs);
  console.log('Seeded events');
  await mongoose.disconnect();
  process.exit(0);
}

run().catch(err => { console.error(err); process.exit(1); });

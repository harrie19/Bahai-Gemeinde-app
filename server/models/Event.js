const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  whatsapp: { type: String, default: null },
  note: { type: String, default: null },
  createdAt: { type: Date, default: Date.now },
  remindersSent: { type: [String], default: [] }
});

module.exports = mongoose.model('Event', EventSchema);

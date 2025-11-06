const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// GET /api/events
router.get('/', async (req, res) => {
  try {
    const list = await Event.find().sort({ date: 1 }).lean();
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

// POST /api/events
router.post('/', async (req, res) => {
  try {
    const { title, date, whatsapp, note } = req.body;
    if (!title || !date) return res.status(400).json({ error: 'title and date required' });
    const ev = new Event({ title, date, whatsapp: whatsapp || null, note: note || null });
    await ev.save();
    res.status(201).json(ev);
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

// DELETE /api/events/:id
router.delete('/:id', async (req, res) => {
  try {
    const del = await Event.findByIdAndDelete(req.params.id);
    if (!del) return res.status(404).json({ error: 'not found' });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

module.exports = router;

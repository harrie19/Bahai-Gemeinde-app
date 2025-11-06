const express = require('express');
const router = express.Router();
const SUBSCRIPTIONS = [];

router.post('/', (req, res) => {
  const sub = req.body;
  if (!sub) return res.status(400).json({ error: 'subscription required' });
  if (sub.endpoint) {
    const exists = SUBSCRIPTIONS.find(s => s.endpoint === sub.endpoint);
    if (!exists) SUBSCRIPTIONS.push(sub);
  } else {
    SUBSCRIPTIONS.push(sub);
  }
  res.status(201).json({ ok: true });
});

router.get('/', (req, res) => {
  res.json(SUBSCRIPTIONS);
});

module.exports = router;

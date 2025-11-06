const cron = require('node-cron');
const Event = require('./models/Event');

let running = false;

module.exports = {
  start() {
    if (running) return;
    running = true;
    cron.schedule('*/30 * * * * *', async () => {
      try {
        const now = new Date();
        const inOneMinute = new Date(now.getTime() + 60 * 1000);
        const events = await Event.find({ date: { $gt: now, $lte: inOneMinute } }).lean();
        for (const ev of events) {
          console.log(\`[Scheduler] Event "\${ev.title}" due at \${ev.date} — demo reminder\`);
          await Event.findByIdAndUpdate(ev._id, { $push: { remindersSent: new Date().toISOString() }});
        }
      } catch (err) {
        console.error('[Scheduler] error', err.message);
      }
    });
    console.log('Scheduler started (every 30s)');
  }
};

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const eventsRouter = require('./routes/events');
const subscribeRouter = require('./routes/subscribe');
const scheduler = require('./scheduler');

const app = express();
const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI;

app.use(cors());
app.use(bodyParser.json());

app.use('/api/events', eventsRouter);
app.use('/api/subscribe', subscribeRouter);
app.get('/health', (req, res) => res.json({ status: 'ok' }));

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(\`Server listening on http://localhost:\${PORT}\`);
      scheduler.start();
    });
  })
  .catch(err => {
    console.error('MongoDB connection error', err.message);
    process.exit(1);
  });

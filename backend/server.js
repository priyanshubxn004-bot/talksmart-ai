const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const vivaRoutes = require('./routes/vivaRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/viva', vivaRoutes);

const PORT = process.env.PORT || 5000;

if (process.env.MONGO_URI) {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.error('MongoDB error:', err.message));
}

app.listen(PORT, () => {
  console.log(`TalkSmart AI server running on port ${PORT}`);
});

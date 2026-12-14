const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema(
  {
    subject: { type: String, required: true },
    question: { type: String, required: true },
    transcript: { type: String, required: true },
    wpm: { type: Number, default: 0 },
    fillerCount: { type: Number, default: 0 },
    score: { type: Number, default: 0 },
    feedback: { type: String, default: '' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Session', sessionSchema);

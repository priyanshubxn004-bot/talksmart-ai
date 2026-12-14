const express = require('express');
const router = express.Router();

const FILLERS = ['um', 'uh', 'like', 'basically', 'actually', 'you know'];

router.post('/evaluate', (req, res) => {
  const { transcript = '', durationSec = 60, subject = 'General', question = '' } = req.body;
  const words = transcript.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const wpm = durationSec > 0 ? Math.round((wordCount / durationSec) * 60) : 0;

  const lowerWords = words.map((w) => w.toLowerCase().replace(/[^a-z]/g, ''));
  const fillerCount = lowerWords.filter((w) => FILLERS.includes(w)).length;

  const baseScore = Math.min(95, Math.max(45, wordCount * 2 - fillerCount * 4));

  res.json({
    subject,
    question,
    wordCount,
    wpm,
    fillerCount,
    score: baseScore,
    feedback:
      fillerCount > 2
        ? 'Try reducing filler words and pausing briefly between points.'
        : 'Good clarity and pacing. Add concrete technical examples to score higher.'
  });
});

module.exports = router;

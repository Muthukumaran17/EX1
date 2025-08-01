const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 4000;

// In-memory poll data
let poll = {
  question: "What is your favorite programming language?",
  options: ["JavaScript", "Python", "Java", "C++"],
  votes: [0, 0, 0, 0]
};

// Get poll data
app.get('/poll', (req, res) => {
  res.json(poll);
});

// Vote for an option
app.post('/vote', (req, res) => {
  const optionIndex = req.body.optionIndex;

  if (
    typeof optionIndex === "number" &&
    optionIndex >= 0 &&
    optionIndex < poll.options.length
  ) {
    poll.votes[optionIndex]++;
    res.json({ message: "Vote counted", votes: poll.votes });
  } else {
    res.status(400).json({ message: "Invalid option index" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

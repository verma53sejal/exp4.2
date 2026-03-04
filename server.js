const express = require("express");
const app = express();

app.use(express.json());

let cards = [];

// GET all cards
app.get("/api/cards", (req, res) => {
  res.json(cards);
});

// POST new card
app.post("/api/cards", (req, res) => {
  const card = {
    id: Date.now(),
    suit: req.body.suit,
    value: req.body.value,
    collection: req.body.collection
  };

  cards.push(card);
  res.json(card);
});

// DELETE card
app.delete("/api/cards/:id", (req, res) => {
  cards = cards.filter(card => card.id != req.params.id);
  res.json({ message: "Card deleted" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
const express = require("express");
const router = express.Router();

let cards = [
  { id: 1, suit: "Hearts", value: "Ace" },
  { id: 2, suit: "Spades", value: "King" },
  { id: 3, suit: "Diamonds", value: "Queen" }
];

// GET all cards
router.get("/", (req, res) => {
  res.json(cards);
});

// GET card by id
router.get("/:id", (req, res) => {
  const card = cards.find(c => c.id === parseInt(req.params.id));
  if (card) res.json(card);
  else res.status(404).json({ message: "Card not found" });
});

// POST new card
router.post("/", (req, res) => {
  const { suit, value } = req.body;
  if (!suit || !value) {
    return res.status(400).json({ message: "Suit and value required" });
  }
  const newCard = { id: cards.length + 1, suit, value };
  cards.push(newCard);
  res.status(201).json(newCard);
});

// DELETE card
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = cards.findIndex(c => c.id === id);
  if (index !== -1) {
    const deleted = cards.splice(index, 1);
    res.json(deleted[0]);
  } else {
    res.status(404).json({ message: "Card not found" });
  }
});

module.exports = router;

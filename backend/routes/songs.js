const express = require("express");
const router = express.Router();
const db = require("../db");

// Create song
router.post("/", async (req, res) => {
  const { title, artist, lyrics } = req.body;
  await db.execute(
    "INSERT INTO songs (title, artist, lyrics) VALUES (?, ?, ?)",
    [title, artist, lyrics]
  );
  res.status(201).json({ message: "Song created" });
});

// Get all songs
router.get("/", async (req, res) => {
  const [rows] = await db.execute(
    "SELECT id, title, artist, created_at FROM songs ORDER BY created_at DESC"
  );
  res.json(rows);
});

// Update song
router.put("/:id", async (req, res) => {
  const { title, artist, lyrics } = req.body;
  await db.execute(
    "UPDATE songs SET title=?, artist=?, lyrics=? WHERE id=?",
    [title, artist, lyrics, req.params.id]
  );
  res.json({ message: "Song updated" });
});

// Delete song
router.delete("/:id", async (req, res) => {
  await db.execute("DELETE FROM songs WHERE id=?", [req.params.id]);
  res.json({ message: "Song deleted" });
});

module.exports = router;

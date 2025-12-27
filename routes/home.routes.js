const express = require("express");
const router = express.Router();
const Home = require("../models/Home");

// CREATE
router.post("/", async (req, res) => {
  try {
    const home = new Home(req.body);
    await home.save();
    res.status(201).json(home);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL
router.get("/", async (req, res) => {
  const homes = await Home.find();
  res.json(homes);
});

// GET ONE
router.get("/:id", async (req, res) => {
  const home = await Home.findById(req.params.id);
  res.json(home);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Home.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;

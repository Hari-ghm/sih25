const express = require("express");
const router = express.Router();
const Scan = require("../models/Scan");

// Create a scan
router.post("/", async (req, res) => {
  try {
    const scan = new Scan(req.body);
    await scan.save();
    res.json(scan);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all scans
router.get("/", async (req, res) => {
  try {
    const scans = await Scan.find();
    res.json(scans);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Trigger a scan (test route)
router.post("/start", (req, res) => {
  console.log("⚡ Scan triggered from frontend!");
  res.json({ message: "Scan started successfully 🚀" });
});


module.exports = router;

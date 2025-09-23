const mongoose = require("mongoose");

const scanSchema = new mongoose.Schema({
  mode: { type: String, required: true }, // e.g., "AI Mode" or "Manual Mode"
  status: { type: String, default: "Pending" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Scan", scanSchema);

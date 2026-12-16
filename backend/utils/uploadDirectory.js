const os = require("os");
const path = require("path");

module.exports = process.env.VERCEL
  ? path.join(os.tmpdir(), "food-rescue-uploads")
  : path.join(__dirname, "..", "uploads");

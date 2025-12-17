
const express = require("express");
const crypto = require("crypto");

const app = express();
app.use(express.json());

const urlMap = new Map();

function generateShortCode() {
  return crypto.randomBytes(4).toString("hex");
}

app.post("/shorten", (req, res) => {
  const { longUrl } = req.body;
  if (!longUrl) {
    return res.status(400).json({ error: "longUrl is required" });
  }

  const shortCode = generateShortCode();
  urlMap.set(shortCode, longUrl);

  res.json({
    shortUrl: `http://localhost:3000/${shortCode}`
  });
});

app.get("/:code", (req, res) => {
  const longUrl = urlMap.get(req.params.code);
  if (!longUrl) {
    return res.status(404).send("URL not found");
  }
  res.redirect(longUrl);
});

app.listen(3000, () => {
  console.log("URL Shortener running on http://localhost:3000");
});

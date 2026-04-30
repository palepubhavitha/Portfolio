const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// paths
const messagePath = path.join(__dirname, "../database/messages.json");
const dataPath = path.join(__dirname, "../database/data.json");

// GET projects
app.get("/api/projects", (req, res) => {
  const data = JSON.parse(fs.readFileSync(dataPath));
  res.json(data);
});

// GET messages
app.get("/api/messages", (req, res) => {
  const messages = JSON.parse(fs.readFileSync(messagePath));
  res.json(messages);
});

// SAVE message
app.post("/api/contact", (req, res) => {
  console.log("Incoming data:", req.body);

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.json({ success: false, msg: "Missing fields" });
  }

  const messages = JSON.parse(fs.readFileSync(messagePath));

  messages.push({ name, email, message });

  fs.writeFileSync(messagePath, JSON.stringify(messages, null, 2));

  console.log("Saved to JSON ✅");

  res.json({ success: true });
});

// DELETE message
app.delete("/api/messages/:index", (req, res) => {
  const index = req.params.index;

  const messages = JSON.parse(fs.readFileSync(messagePath));

  messages.splice(index, 1);

  fs.writeFileSync(messagePath, JSON.stringify(messages, null, 2));

  res.json({ success: true });
});

// SERVER
app.listen(5000, () => {
  console.log("Server running → http://localhost:5000 🚀");
});
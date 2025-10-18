// server.js
require("dotenv").config();
const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// 🧾 Custom Middleware: Request Logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// 🧠 Built-in middleware for JSON
app.use(express.json());

// 🌍 Serve static HTML
app.use(express.static("public"));

// ✅ GET /
app.get("/", (req, res) => {
  res.send("My Week 2 API!");
});

// ✅ POST /user
app.post("/user", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Missing name or email" });
  }

  res.json({ message: `Hello, ${name}!` });
});

// ✅ GET /user/:id
app.get("/user/:id", (req, res) => {
  const { id } = req.params;
  res.send(`User ${id} profile`);
});

// 🚀 Start Server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

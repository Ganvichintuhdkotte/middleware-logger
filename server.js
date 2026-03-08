const express = require("express");

const app = express();
const PORT = 3000;

// Middleware Logger
app.use((req, res, next) => {
  const now = new Date();
  const time = now.toLocaleTimeString();

  console.log(`${time} ${req.method} ${req.url}`);

  next();
});

// Root Route
app.get("/", (req, res) => {
  res.send("Middleware Logger API Running");
});

// Users Route
app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "John" },
    { id: 2, name: "Jane" }
  ]);
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
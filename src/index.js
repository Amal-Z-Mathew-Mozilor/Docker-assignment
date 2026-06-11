const express = require("express");
const app = express();

// GET endpoint — when someone visits this URL with a GET request, send "Hello World"
app.get("/", (req, res) => {
  res.send("Hello World");
});
app.get("/hi", (req, res) => {
  res.send("hi");
});
app.listen(3000, () => {
  console.log("Running on http://localhost:3000");
});
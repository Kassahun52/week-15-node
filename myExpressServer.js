const express = require("express");
const randomNumber = require("./randomNumber");
const path = require("path");

const app = express();

// Route for home - random number
app.get("/", (req, res) => {
  const num = randomNumber.random();
  res.send(`Random number: ${num}`);
});

// Route for about page
app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "static", "about.html"));
});

app.listen(1234, () => {
  console.log("Express server running on port 1234");
});
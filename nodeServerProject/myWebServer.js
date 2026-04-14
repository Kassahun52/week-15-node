


const http = require("http");
const fs = require("fs");
const path = require("path");
const randomNumber = require("./randomNumber");

const server = http.createServer((req, res) => {
  if (req.url === "/about") {
    const filePath = path.join(__dirname, "static", "about.html");
    fs.readFile(filePath, (err, data) => {
      res.end(data);
    });
  } else {
    const num = randomNumber.random();
    res.end(`Random number: ${num}`);
  }
});

server.listen(1234, () => {
  console.log("Server running on port 1234");
});
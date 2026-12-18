const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("<h1>Hello from my Dockerized Node.js Application!</h1><p>Task 5.2 CI/CD pipeline.</p>");
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy" });
});

if (require.main === module) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log("Node.js application running on port " + PORT);
  });
}

module.exports = app;

console.log("******** SERVER.JS EXECUTED ********");
const express = require("express");

// Import Logger
const Log = require("../logging-middleware/logger");

// Import Routes
const notificationRoutes = require(
  "./routes/notificationRoutes"
);

const app = express();

// Middleware
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Server Working");
});

// Notification Routes
app.use(
  "/api/notifications",
  notificationRoutes
);
app.post("/test", (req, res) => {
  res.json({
    success: true,
    message: "Test Route Working"
  });
});
console.log("Server File Loaded");
// Start Server
app.listen(3000, async () => {

  try {

    await Log(
      "info",
      "service",
      "Notification service started successfully"
    );

  } catch (error) {

    console.log(
      "Logger Error:",
      error.message
    );

  }

  console.log(
    "Server Running on Port 3000"
  );

});
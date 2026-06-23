const express = require("express");
const router = express.Router();

console.log("notificationRoutes Loaded");

const {
  sendNotification
} = require("../controllers/notificationController");

router.post("/send", sendNotification);

module.exports = router;
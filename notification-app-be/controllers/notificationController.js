const Log = require(
  "../../logging-middleware/logger"
);

exports.sendNotification =
  async (req, res) => {

    await Log(
      "info",
      "controller",
      "Notification Request Received"
    );

    res.json({
      success: true,
      message: "Notification Sent"
    });
};
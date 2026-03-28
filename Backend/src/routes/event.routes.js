const express = require("express");
const router = express.Router();

const eventController = require("../controllers/event.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// All events require authenticated user
router.post(
  "/",
  authMiddleware.verifyToken,
  eventController.trackEvent
);

module.exports = router;

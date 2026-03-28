const express = require("express");
const router = express.Router();

const controller = require("../controllers/recommendation.contoller");
const authMiddleware = require("../middlewares/auth.middleware");

router.get(
  "/",
  authMiddleware.verifyToken,
  controller.getRecommendations
);

module.exports = router;
const express = require("express");
const eventRoutes = require("./event.routes");

const router = express.Router();
const authRoutes = require("./auth.routes");
const productRoutes = require("./product.routes");
const recommendationRoutes = require("./recommendation.routes");

router.use("/recommendations", recommendationRoutes);

router.use("/events", eventRoutes);
router.use("/auth", authRoutes);
router.use("/products", productRoutes);

router.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

module.exports = router;

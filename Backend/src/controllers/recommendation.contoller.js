const mlService = require("../services/ml.service");
const Product = require("../models/product.model");
const { redisClient } = require("../config/redis");

const getRecommendations = async (req, res, next) => {
  try {
    const userId = req.user.userId;

    const cacheKey = `reco:${userId}`;

    // 🔥 STEP 1: CHECK CACHE
    const cached = await redisClient.get(cacheKey);

    if (cached) {
      console.log("⚡ Cache HIT");

      return res.json({
        success: true,
        source: "cache",
        recommendations: JSON.parse(cached),
      });
    }

    console.log("🐢 Cache MISS");

    // 🔥 STEP 2: ML CALL
    const mlData = await mlService.getRecommendations(userId);
    const categories = mlData.recommendations;

    // 🔥 STEP 3: DB FETCH
    const products = await Product.find({
      category: { $in: categories },
      isActive: true,
    }).limit(5);

    // 🔥 STEP 4: STORE IN CACHE (TTL = 60 sec)
    await redisClient.setEx(
      cacheKey,
      60,
      JSON.stringify(products)
    );

    return res.json({
      success: true,
      source: "ml",
      recommendations: products,
    });

  } catch (err) {
    next(err);
  }
};

module.exports = {
  getRecommendations,
};
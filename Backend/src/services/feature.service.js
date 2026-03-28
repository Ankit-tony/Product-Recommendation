const UserFeature = require("../models/userFeature.model");
const Product = require("../models/product.model");

const updateUserFeatures = async ({ userId, productId, eventType }) => {
  const product = await Product.findById(productId);
  if (!product) return;

  let userFeature = await UserFeature.findOne({ userId });

  if (!userFeature) {
    userFeature = new UserFeature({ userId });
  }

  // Update last active
  userFeature.lastActiveAt = new Date();

  // 🔥 CATEGORY CLICK TRACKING
  if (eventType === "product_viewed" || eventType === "product_clicked") {
    const category = product.category;

    userFeature.categoryClicks.set(
      category,
      (userFeature.categoryClicks.get(category) || 0) + 1
    );
  }

  // 🔥 PURCHASE LOGIC
  if (eventType === "product_purchased") {
    userFeature.totalPurchases += 1;

    const totalSpent =
      userFeature.avgPurchasePrice * (userFeature.totalPurchases - 1) +
      product.price;

    userFeature.avgPurchasePrice =
      totalSpent / userFeature.totalPurchases;
  }

  await userFeature.save();
};

module.exports = {
  updateUserFeatures,
};
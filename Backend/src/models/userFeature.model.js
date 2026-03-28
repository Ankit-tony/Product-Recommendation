const mongoose = require("mongoose");

const userFeatureSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      unique: true,
      index: true,
    },

    categoryClicks: {
      type: Map,
      of: Number,
      default: {},
    },

    totalPurchases: {
      type: Number,
      default: 0,
    },

    avgPurchasePrice: {
      type: Number,
      default: 0,
    },

    lastActiveAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.models.UserFeature ||
  mongoose.model("UserFeature", userFeatureSchema);
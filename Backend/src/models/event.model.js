const mongoose = require("mongoose");
const EVENT_TYPES = require("../constants/eventTypes");

const eventSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      index: true,
    },

    eventType: {
      type: String,
      enum: Object.values(EVENT_TYPES),
      required: true,
      index: true,
    },

    timestamp: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    versionKey: false,
  }
);

module.exports =
  mongoose.models.Event || mongoose.model("Event", eventSchema);

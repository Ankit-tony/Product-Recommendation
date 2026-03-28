const Product = require("../models/product.model");
const EVENT_TYPES = require("../constants/eventTypes");
const { enqueueEvent } = require("../queue/event.queue");

const trackEvent = async ({ userId, productId, eventType }) => {
  if (!Object.values(EVENT_TYPES).includes(eventType)) {
    throw new Error("Invalid event type");
  }

  const product = await Product.findById(productId);
  if (!product) {
    throw new Error("Product not found");
  }

  // 🔥 PUSH TO QUEUE (instead of DB)
  enqueueEvent({
    userId,
    productId,
    eventType,
  });

  return { message: "Event queued successfully" };
};

module.exports = {
  trackEvent,
};
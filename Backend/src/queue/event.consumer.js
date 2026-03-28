const { dequeueEvent } = require("./event.queue");
const Event = require("../models/event.model");
const { updateUserFeatures } = require("../services/feature.service");


const processEvents = async () => {
  while (true) {
    const event = dequeueEvent();

    if (event) {
      console.log("⚙️ Processing event:", event.eventType);

      try {
        await Event.create(event);
        await updateUserFeatures(event);
        console.log("✅ Event stored in DB");
      } catch (err) {
        console.error("❌ Failed to store event:", err.message);
      }
    }

    // Prevent CPU overload
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
};

module.exports = processEvents;
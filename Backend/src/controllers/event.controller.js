const eventService = require("../services/event.service");

const trackEvent = async (req, res, next) => {
  console.log("REQ BODY:", req.body);
  try {
    const { productId, eventType } = req.body;

    await eventService.trackEvent({
      userId: req.user.userId,
      productId,
      eventType,
    });

    res.status(201).json({
      success: true,
      message: "Event recorded",
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  trackEvent,
};

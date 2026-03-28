import api from "./axios";

export const trackEvent = async ({ productId, eventType }) => {
  await api.post("/events", {
    productId,
    eventType,
  });
};

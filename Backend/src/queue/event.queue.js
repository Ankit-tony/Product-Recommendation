const eventQueue = [];

const enqueueEvent = (event) => {
  eventQueue.push(event);
  console.log("📥 Event queued:", event.eventType);
};

const dequeueEvent = () => {
  return eventQueue.shift();
};

module.exports = {
  enqueueEvent,
  dequeueEvent,
};
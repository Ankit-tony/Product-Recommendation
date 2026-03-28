const { createClient } = require("redis");

const redisClient = createClient({
  url: "redis://localhost:6379",
});

// Error handling
redisClient.on("error", (err) => {
  console.error("❌ Redis Error:", err);
});

// Connect function
const connectRedis = async () => {
  try {
    await redisClient.connect();
    console.log("✅ Redis connected");
  } catch (err) {
    console.error("❌ Redis connection failed:", err.message);
  }
};

module.exports = {
  redisClient,
  connectRedis,
};
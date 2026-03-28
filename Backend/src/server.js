require("./config/env");
const app = require("./app");
const connectDB = require("./config/database");
const { port, nodeEnv } = require("./config/env");
const processEvents = require("./queue/event.consumer");
const { connectRedis } =require("./config/redis");


connectRedis();
// Connect to database
connectDB();
processEvents();
// Start server
app.listen(port, () => {
  console.log(
    `🚀 Server running in ${nodeEnv} mode on http://localhost:${port}`
  );
});

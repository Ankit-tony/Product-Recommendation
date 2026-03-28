const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error("❌ MONGO_URI not defined in environment variables");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, {
      autoIndex: false,        // disable in production
      serverSelectionTimeoutMS: 5000,
    });

    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);

    // Retry connection after delay (simple backoff)
    setTimeout(() => {
      console.log("🔄 Retrying MongoDB connection...");
      connectDB();
    }, 5000);
  }
};

module.exports = connectDB;

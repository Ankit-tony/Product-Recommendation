const axios = require("axios");

const ML_BASE_URL = "http://localhost:8000";

const getRecommendations = async (userId) => {
  try {
    const response = await axios.get(
      `${ML_BASE_URL}/recommend`,
      {
        params: { user_id: userId },
      }
    );

    return response.data;
  } catch (error) {
    console.error("ML Service Error:", error.message);

    // 🔥 fallback (VERY IMPORTANT)
    return {
      recommendations: ["electronics"],
      message: "ML service unavailable",
    };
  }
};

module.exports = {
  getRecommendations,
};
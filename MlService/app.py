from fastapi import FastAPI
import joblib

app = FastAPI()

# 🔥 Load model at startup
model = joblib.load("model_v1.pkl")


@app.get("/")
def home():
    return {"message": "ML Service Running 🚀"}

POPULAR_CATEGORIES = ["electronics", "clothing"]
@app.get("/recommend")
def recommend(user_id: str):
    # 🔥 Cold start handling
    if user_id not in model:
        return {
            "recommendations": POPULAR_CATEGORIES,
            "message": "Cold start user"
        }

    user_prefs = model[user_id]

    # Sort categories by preference
    sorted_categories = sorted(
        user_prefs,
        key=user_prefs.get,
        reverse=True
    )

    return {
        "recommendations": sorted_categories[:3]
    }
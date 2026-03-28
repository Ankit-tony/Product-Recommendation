import joblib
from data_loader import load_events, load_products
from model import build_user_preferences, convert_to_normal_dict

def train():
    print("📥 Loading data...")
    events = load_events()
    products = load_products()

    if events.empty or products.empty:
        print("❌ No data found. Add events/products first.")
        return

    print("⚙️ Building model...")
    user_prefs = build_user_preferences(events, products)

    user_prefs = convert_to_normal_dict(user_prefs)

    print("💾 Saving model...")
    joblib.dump(user_prefs, "model_v1.pkl")

    print("✅ Model trained successfully!")

if __name__ == "__main__":
    train()
from collections import defaultdict

# 🔥 Event weights
EVENT_WEIGHTS = {
    "product_viewed": 1,
    "product_clicked": 2,
    "product_purchased": 5,
}

# ✅ Replace lambda with function
def create_inner_dict():
    return defaultdict(int)

def build_user_preferences(events_df, products_df):
    user_prefs = defaultdict(create_inner_dict)

    # Convert IDs to string
    products_df["_id"] = products_df["_id"].astype(str)

    for _, row in events_df.iterrows():
        user_id = str(row["userId"])
        product_id = str(row["productId"])
        event_type = row["eventType"]

        product = products_df[products_df["_id"] == product_id]

        if product.empty:
            continue

        category = product.iloc[0]["category"]

        weight = EVENT_WEIGHTS.get(event_type, 0)

        user_prefs[user_id][category] += weight

    return user_prefs

def convert_to_normal_dict(d):
    return {k: dict(v) for k, v in d.items()}
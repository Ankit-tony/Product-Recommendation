from pymongo import MongoClient
import pandas as pd

client = MongoClient("mongodb://localhost:27017/")
db = client["ecommerce-reco"]

def load_events():
    events = list(db.events.find())
    return pd.DataFrame(events)

def load_products():
    products = list(db.products.find())
    return pd.DataFrame(products)
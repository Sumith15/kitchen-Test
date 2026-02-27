from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import joblib
import requests
import random
from datetime import datetime

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

print("Loading AI Models...")
master_model = joblib.load("data/master_xgb_model.pkl")
encoder = joblib.load("data/menu_encoder.pkl")
history_df = pd.read_csv("data/recent_full_history.csv")
master_model.set_params(device='cpu')

class PredictionRequest(BaseModel):
    target_date: str
    city: str
    has_event: bool

def get_live_weather(city, target_date_str):
    try:
        geo_url = f"https://geocoding-api.open-meteo.com/v1/search?name={city}&count=1&language=en&format=json"
        geo_response = requests.get(geo_url).json()
        if "results" not in geo_response: return {"temp": 70, "is_raining": 0}
            
        lat = geo_response["results"][0]["latitude"]
        lon = geo_response["results"][0]["longitude"]
        weather_url = f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&start_date={target_date_str}&end_date={target_date_str}&daily=temperature_2m_max,precipitation_sum&temperature_unit=fahrenheit&timezone=auto"
        w_response = requests.get(weather_url).json()
        
        return {
            "temp": int(w_response["daily"]["temperature_2m_max"][0]),
            "is_raining": 1 if w_response["daily"]["precipitation_sum"][0] > 1.0 else 0
        }
    except Exception:
        return {"temp": 72, "is_raining": 0}

@app.post("/predict")
def predict_demand(request: PredictionRequest):
    selected_date = datetime.strptime(request.target_date, "%Y-%m-%d")
    weather = get_live_weather(request.city, request.target_date)
    
    # Seed random with the specific date so inventory doesn't flicker on refresh
    random.seed(selected_date.toordinal())
    
    menu_items = encoder.classes_
    predictions = []

    for item in menu_items:
        item_history = history_df[history_df["Item_Name"] == item].sort_values(by="Date")
        
        lag1 = int(item_history.iloc[-1]["Demand"]) if not item_history.empty else 0
        lag7 = int(item_history.iloc[0]["Demand"]) if len(item_history) >= 7 else lag1
        roll7 = float(item_history["Demand"].mean()) if not item_history.empty else float(lag1)
        
        input_df = pd.DataFrame({
            "Item_Code": [encoder.transform([item])[0]],
            "DayOfWeek": [selected_date.weekday()],
            "Month": [selected_date.month],
            "IsWeekend": [1 if selected_date.weekday() >= 5 else 0],
            "Temperature": [weather['temp']],
            "IsRaining": [weather['is_raining']],
            "IsLocalEvent": [1 if request.has_event else 0],
            "Lag1": [lag1], "Lag7": [lag7], "Rolling7": [roll7]
        })
        
        # 1. Base Demand + Buffer
        pred_demand = max(0, int(master_model.predict(input_df)[0]))
        safety_stock = int(pred_demand * 1.08)
        
        # 2. Mock Database Call: Current Inventory
        current_inventory = random.randint(0, max(1, int(safety_stock * 0.35)))
        
        # 3. Calculate Purchase Order / Net Prep
        po_quantity = max(0, safety_stock - current_inventory)
        
        waste_saved = int(safety_stock * 0.20)
        
        predictions.append({
            "menuItem": str(item),
            "predictedDemand": pred_demand,
            "optimalPrep": safety_stock,
            "currentInventory": current_inventory,
            "poQuantity": po_quantity,
            "wastePrevented": waste_saved,
            # We save money on both waste prevented AND the inventory we didn't re-buy
            "moneySaved": float((waste_saved + current_inventory) * 4.50)
        })

    return {
        "weather": weather,
        "predictions": predictions
    }
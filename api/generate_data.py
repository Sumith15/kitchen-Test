import pandas as pd
import numpy as np
import os
from datetime import datetime, timedelta

if not os.path.exists('data'):
    os.makedirs('data')

print("Generating scalable restaurant database...")

# Realistic Restaurant Menu profiles
menu = {
    "Beef Burger":    {"base": 50, "weekend": 20, "rain": 0,   "event": 30},
    "Chicken Wings":  {"base": 40, "weekend": 30, "rain": -5,  "event": 60},
    "Fresh Salmon":   {"base": 20, "weekend": 10, "rain": -10, "event": 5},
    "Caesar Salad":   {"base": 35, "weekend": 5,  "rain": -15, "event": 0},
    "Tomato Soup":    {"base": 15, "weekend": 5,  "rain": 25,  "event": 0},
    "French Fries":   {"base": 80, "weekend": 40, "rain": 0,   "event": 50},
    "Ribeye Steak":   {"base": 15, "weekend": 15, "rain": -5,  "event": 10},
    "Craft Beer":     {"base": 60, "weekend": 50, "rain": -10, "event": 80}
}

end_date = datetime.now() - timedelta(days=1)
start_date = end_date - timedelta(days=730)
dates = pd.date_range(start=start_date, end=end_date)

all_data = []

np.random.seed(42)
temp_array = 60 + 25 * np.sin((dates.month - 4) * (np.pi / 6)) + np.random.normal(0, 5, len(dates))
precip_array = np.random.exponential(scale=0.1, size=len(dates))
is_raining_array = (precip_array > 0.2).astype(int)
is_event_array = np.random.choice([0, 1], size=len(dates), p=[0.9, 0.1])

for item_name, metrics in menu.items():
    df = pd.DataFrame({"Date": dates})
    df["Item_Name"] = item_name
    df["DayOfWeek"] = df["Date"].dt.dayofweek
    df["Month"] = df["Date"].dt.month
    df["IsWeekend"] = df["DayOfWeek"].isin([5, 6]).astype(int)
    
    df["Temperature"] = temp_array
    df["IsRaining"] = is_raining_array
    df["IsLocalEvent"] = is_event_array
    
    demand = (
        metrics["base"] + 
        (df["IsWeekend"] * metrics["weekend"]) + 
        (df["IsRaining"] * metrics["rain"]) + 
        (df["IsLocalEvent"] * metrics["event"]) + 
        np.random.normal(0, 5, len(dates))
    )
    
    if "Soup" in item_name:
        demand += np.maximum(0, 60 - df["Temperature"]) * 0.5
    if "Salad" in item_name:
        demand += np.maximum(0, df["Temperature"] - 70) * 0.3
        
    df["Demand"] = np.maximum(0, demand.astype(int))
    
    df["Lag1"] = df["Demand"].shift(1)
    df["Lag7"] = df["Demand"].shift(7)
    df["Rolling7"] = df["Demand"].rolling(window=7).mean()
    
    all_data.append(df)

final_df = pd.concat(all_data).dropna()
final_df.to_csv("data/full_menu_history.csv", index=False)
print(f"Master Dataset created with {len(final_df)} rows!")
import pandas as pd
from xgboost import XGBRegressor
from sklearn.preprocessing import LabelEncoder
import joblib
import time

print("Loading Master Menu Dataset...")
df = pd.read_csv("data/full_menu_history.csv")

encoder = LabelEncoder()
df["Item_Code"] = encoder.fit_transform(df["Item_Name"])
joblib.dump(encoder, "data/menu_encoder.pkl")

features = [
    "Item_Code", "DayOfWeek", "Month", "IsWeekend", 
    "Temperature", "IsRaining", "IsLocalEvent",
    "Lag1", "Lag7", "Rolling7"
]

X = df[features]
y = df["Demand"]

xgb_params = {
    'n_estimators': 300,
    'learning_rate': 0.05,
    'max_depth': 8,
    'device': 'cpu', 
    'random_state': 42
}

print("Training the Universal Kitchen Agent...")
start = time.time()
master_model = XGBRegressor(**xgb_params)
master_model.fit(X, y)
print(f"Done in {time.time() - start:.2f} seconds.")

joblib.dump(master_model, "data/master_xgb_model.pkl")
df.sort_values(by="Date").tail(len(encoder.classes_) * 7).to_csv("data/recent_full_history.csv", index=False)
print("Universal Agent trained and saved successfully!")    
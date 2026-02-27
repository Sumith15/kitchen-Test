# 🍳 Smart Kitchen: AI-Driven Zero-Waste Ecosystem

![Smart Kitchen Banner](public/placeholder.svg)

## 🌍 The Problem
Food wastage in the hospitality sector is a massive crisis. Inaccurate, manual demand forecasting leads restaurants to systematically overcook, creating massive material and financial waste at the source before a single dish is even served. 

## 💡 Our Solution
**Smart Kitchen** is the proactive, preventative phase of our Zero-Waste Ecosystem. It features a proprietary AI engine that leverages machine learning to dynamically forecast exact menu demand. By autonomously ingesting historical sales and fusing it with real-time contextual APIs (live weather and local events), the AI prescribes hyper-accurate "optimal prep" volumes. 

This intelligent forecasting eliminates blind overcooking, slashes material waste, optimizes inventory, and maximizes daily profitability.

---

## ✨ Key Features
* **🧠 Predictive AI Engine:** Uses an XGBoost Regressor to predict exact demand for every menu item based on rolling averages and historical lags.
* **🌤️ Live Context Integration:** Dynamically fetches real-time temperature and precipitation forecasts via the Open-Meteo API to adjust predictions on the fly.
* **🛡️ Optimal Prep & Buffer Calculation:** Calculates the mathematically perfect "Safety Stock" (adding an 8% buffer) to ensure you never under-prep while completely preventing over-prep.
* **💰 Real-Time Impact Metrics:** Explicitly calculates and displays "Waste Prevented" and "Money Saved" to prove that sustainability drives profitability.
* **📊 Interactive Dashboard:** A modern, React-based UI featuring KPI cards, Bar/Line charts, and a live-syncing AI Prep Sheet.

---

## 🛠️ Tech Stack
**Frontend Layer:**
* React (Vite)
* TypeScript
* Tailwind CSS
* shadcn-ui & Recharts (Data Visualization)

**Backend & AI Layer:**
* Python (FastAPI)
* XGBoost (Machine Learning)
* Pandas & Scikit-learn (Data Processing & Encoding)
* Open-Meteo API (External Weather Data)

---

## 🚀 Getting Started

Follow these steps to get the project running locally on your machine.

### Prerequisites
* **Node.js** (v18+)
* **Python** (3.9+)
* **Git**

### 1. Clone the Repository
```bash
git clone <YOUR_REPO_URL>
cd smart-kitchen

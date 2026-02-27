import { ChefHat, MapPin, Calendar, Zap, Wind, Droplets, Thermometer, CloudRain, Sun } from "lucide-react";

// Accept props from Index.tsx
const Sidebar = ({ city, setCity, date, setDate, hasEvent, setHasEvent, weather }) => {
  return (
    <aside className="w-72 min-h-screen flex flex-col gap-5 p-5 glass-card-strong rounded-none border-r border-[hsl(var(--glass-border)/0.4)] animate-fade-up">
      <div className="flex items-center gap-3 pb-2">
        <div className="relative w-10 h-10 rounded-xl glass-card flex items-center justify-center glow-green">
          <ChefHat className="w-5 h-5 text-neon-green" />
          <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-neon-green pulse-dot" />
        </div>
        <div>
          <h1 className="text-sm font-bold text-neon-green leading-tight">Smart Kitchen OS</h1>
          <p className="text-[10px] text-muted-foreground">AI Food Waste Intelligence</p>
        </div>
      </div>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[hsl(var(--glass-border))] to-transparent" />

      {/* Inputs */}
      <div className="flex flex-col gap-4">
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Control Center</p>
        
        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-muted-foreground flex items-center gap-1.5">
            <MapPin className="w-3 h-3 text-electric-blue" /> Restaurant City
          </label>
          <input
            type="text"
            value={city}
            // Update parent state
            onChange={(e) => setCity(e.target.value)}
            className="glass-input w-full rounded-lg px-3 py-2 text-sm font-medium"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-muted-foreground flex items-center gap-1.5">
            <Calendar className="w-3 h-3 text-electric-blue" /> Date
          </label>
          <input
            type="date"
            value={date}
            // Update parent state
            onChange={(e) => setDate(e.target.value)}
            className="glass-input w-full rounded-lg px-3 py-2 text-sm font-medium"
            style={{ colorScheme: 'dark' }}
          />
        </div>

        <div className="flex items-center justify-between glass-card rounded-xl px-4 py-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-yellow-400" /> Event Today?
            </span>
          </div>
          <button
            onClick={() => setHasEvent(!hasEvent)}
            className={`relative w-12 h-6 rounded-full transition-all duration-300 ${hasEvent ? 'bg-neon-green' : 'bg-[hsl(var(--muted))]'}`}
          >
            <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${hasEvent ? 'left-7' : 'left-1'}`} />
          </button>
        </div>
      </div>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[hsl(var(--glass-border))] to-transparent" />

      {/* Live Weather passed from Python! */}
      <div className="flex flex-col gap-3">
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Live Satellite Weather</p>
        <div className="glass-card rounded-2xl p-4 relative overflow-hidden">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-xs text-muted-foreground">{city}</p>
              <p className="text-3xl font-bold">
                <span className={weather.is_raining ? "text-blue-300" : "text-yellow-300"}>{weather.temp}°F</span>
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">{weather.is_raining ? "Rain Expected 🌧️" : "Clear Skies ☀️"}</p>
            </div>
            {weather.is_raining ? <CloudRain className="w-8 h-8 text-blue-400" /> : <Sun className="w-8 h-8 text-yellow-400" />}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
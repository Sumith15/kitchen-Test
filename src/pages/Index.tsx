// import { useState, useEffect } from "react";
// import { Bell, Settings, RefreshCw, BrainCircuit } from "lucide-react";
// import Sidebar from "@/components/dashboard/Sidebar";
// import KPICards from "@/components/dashboard/KPICards";
// import BarChart from "@/components/dashboard/BarChart";
// import LineChart from "@/components/dashboard/LineChart";
// import PrepSheet from "@/components/dashboard/PrepSheet";

// const Index = () => {
//   // 1. Global State
//   const [city, setCity] = useState("Hyderabad");
//   const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
//   const [hasEvent, setHasEvent] = useState(false);
  
//   const [weather, setWeather] = useState({ temp: 0, is_raining: 0 });
//   const [predictions, setPredictions] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);

//   // 2. Fetch Data from Python Backend
//   const fetchPredictions = async () => {
//     setIsLoading(true);
//     try {
//       const response = await fetch("http://127.0.0.1:8000/predict", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ city, target_date: date, has_event: hasEvent }),
//       });
//       const data = await response.json();
//       setWeather(data.weather);
//       setPredictions(data.predictions);
//     } catch (error) {
//       console.error("Make sure Python backend is running!", error);
//     }
//     setIsLoading(false);
//   };

//   // Run fetch whenever inputs change
//   useEffect(() => {
//     fetchPredictions();
//   }, [city, date, hasEvent]);

//   return (
//     <div className="flex min-h-screen" style={{ background: 'var(--gradient-dark)' }}>
//       <div className="fixed inset-0 pointer-events-none z-0" style={{ background: 'var(--gradient-mesh)' }} />

//       {/* 3. Pass state to Sidebar */}
//       <Sidebar 
//         city={city} setCity={setCity} 
//         date={date} setDate={setDate} 
//         hasEvent={hasEvent} setHasEvent={setHasEvent}
//         weather={weather}
//       />

//       <main className="flex-1 flex flex-col min-h-screen overflow-auto relative z-10">
//         <header className="flex items-center justify-between px-8 py-4 border-b border-[hsl(var(--glass-border)/0.3)] animate-fade-up" style={{ background: 'hsl(var(--glass-bg)/0.4)', backdropFilter: 'blur(10px)' }}>
//           <div className="flex items-center gap-3">
//             <BrainCircuit className="w-5 h-5 text-neon-green" />
//             <div>
//               <h2 className="text-sm font-bold text-foreground">Operations Dashboard</h2>
//               <p className="text-[10px] text-muted-foreground">Target Date: {date}</p>
//             </div>
//           </div>

//           <div className="flex items-center gap-2">
//             <button onClick={fetchPredictions} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-card text-[11px] text-muted-foreground hover:text-neon-green transition-colors duration-200 group">
//               <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin text-neon-green" : "group-hover:rotate-180 transition-transform duration-500"}`} />
//               {isLoading ? "Syncing..." : "Refresh"}
//             </button>
//             <button className="relative w-8 h-8 rounded-lg glass-card flex items-center justify-center hover:glow-blue transition-all duration-200">
//               <Bell className="w-4 h-4 text-muted-foreground" />
//             </button>
//             <button className="w-8 h-8 rounded-lg glass-card flex items-center justify-center hover:glow-green transition-all duration-200">
//               <Settings className="w-4 h-4 text-muted-foreground" />
//             </button>
//           </div>
//         </header>

//         <div className="flex-1 p-8 flex flex-col gap-6">
//           <KPICards />
//           <div className="grid grid-cols-2 gap-5">
//             <BarChart />
//             <LineChart />
//           </div>
//           {/* 4. Pass predictions to PrepSheet */}
//           <PrepSheet predictions={predictions} />
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Index;

import { useState, useEffect } from "react";
import { Bell, Settings, RefreshCw, BrainCircuit } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import KPICards from "@/components/dashboard/KPICards";
import BarChart from "@/components/dashboard/BarChart";
import LineChart from "@/components/dashboard/LineChart";
import PrepSheet from "@/components/dashboard/PrepSheet";

const Index = () => {
  // Global State
  const [city, setCity] = useState("Hyderabad");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [hasEvent, setHasEvent] = useState(false);
  
  const [weather, setWeather] = useState({ temp: 0, is_raining: 0 });
  const [predictions, setPredictions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch Data from Python Backend
  const fetchPredictions = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ city, target_date: date, has_event: hasEvent }),
      });
      const data = await response.json();
      setWeather(data.weather);
      setPredictions(data.predictions);
    } catch (error) {
      console.error("Make sure Python backend is running on port 8000!", error);
    }
    setIsLoading(false);
  };

  // Run fetch whenever inputs change
  useEffect(() => {
    fetchPredictions();
  }, [city, date, hasEvent]);

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--gradient-dark)' }}>
      <div className="fixed inset-0 pointer-events-none z-0" style={{ background: 'var(--gradient-mesh)' }} />

      <Sidebar 
        city={city} setCity={setCity} 
        date={date} setDate={setDate} 
        hasEvent={hasEvent} setHasEvent={setHasEvent}
        weather={weather}
      />

      <main className="flex-1 flex flex-col min-h-screen overflow-auto relative z-10">
        <header className="flex items-center justify-between px-8 py-4 border-b border-[hsl(var(--glass-border)/0.3)] animate-fade-up" style={{ background: 'hsl(var(--glass-bg)/0.4)', backdropFilter: 'blur(10px)' }}>
          <div className="flex items-center gap-3">
            <BrainCircuit className="w-5 h-5 text-neon-green" />
            <div>
              <h2 className="text-sm font-bold text-foreground">Operations Dashboard</h2>
              <p className="text-[10px] text-muted-foreground">Target Date: {date}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={fetchPredictions} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-card text-[11px] text-muted-foreground hover:text-neon-green transition-colors duration-200 group">
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin text-neon-green" : "group-hover:rotate-180 transition-transform duration-500"}`} />
              {isLoading ? "Syncing..." : "Refresh"}
            </button>
            <button className="relative w-8 h-8 rounded-lg glass-card flex items-center justify-center hover:glow-blue transition-all duration-200">
              <Bell className="w-4 h-4 text-muted-foreground" />
            </button>
            <button className="w-8 h-8 rounded-lg glass-card flex items-center justify-center hover:glow-green transition-all duration-200">
              <Settings className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </header>

        <div className="flex-1 p-8 flex flex-col gap-6">
          {/* Passing live predictions to KPI Cards */}
          <KPICards predictions={predictions} />

          <div className="grid grid-cols-2 gap-5">
            {/* Passing live predictions to Bar Chart */}
            <BarChart predictions={predictions} />
            <LineChart />
          </div>

          {/* Passing live predictions to Prep Sheet */}
          <PrepSheet predictions={predictions} />
        </div>
      </main>
    </div>
  );
};

export default Index;
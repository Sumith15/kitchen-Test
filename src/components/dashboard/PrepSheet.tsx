import { ShieldCheck } from "lucide-react";

// Accept predictions from Python AI
const PrepSheet = ({ predictions = [] }) => {
  return (
    <div className="glass-card animate-fade-up delay-700 rounded-2xl overflow-hidden">
      <div className="px-6 py-4 flex items-center justify-between border-b border-[hsl(var(--border))]">
        <div>
          <h3 className="text-sm font-bold text-foreground">AI Prep Sheet</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Live real-time predictions from XGBoost Model</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-neon-green pulse-dot" />
          <span className="text-[10px] text-neon-green font-semibold">Connected to Python Backend</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[hsl(var(--border))]" style={{ background: 'hsl(var(--muted)/0.5)' }}>
              {["Menu Item", "AI Predicted Demand", "Optimal Prep (w/ Buffer)", "Waste Prevented"].map((col) => (
                <th key={col} className="px-5 py-3 text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {predictions.map((row, i) => (
              <tr key={row.menuItem} className="border-b border-[hsl(var(--border)/0.5)] transition-colors duration-200">
                <td className="px-5 py-3.5"><span className="text-sm font-semibold text-foreground">{row.menuItem}</span></td>
                
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold mono text-electric-blue">{row.predictedDemand} portions</span>
                  </div>
                </td>
                
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold mono text-neon-green">{row.optimalPrep}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-md pill-green">+8% buffer</span>
                  </div>
                </td>
                
                <td className="px-5 py-3.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold pill-green">
                    <ShieldCheck className="w-3 h-3" /> {row.wastePrevented} portions saved
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PrepSheet;
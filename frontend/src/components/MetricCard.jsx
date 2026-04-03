import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const MetricCard = ({ title, value, unit, icon: Icon, iconColorClass, trend = 0 }) => {
  const [displayVal, setDisplayVal] = useState(value);

  // A simple numerical transition handling
  useEffect(() => {
    setDisplayVal(value);
  }, [value]);

  return (
    <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col justify-between shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-white/20 relative overflow-hidden min-h-[140px] group">
      {/* Abstract Background Icon */}
      <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12 pointer-events-none text-white">
         {Icon && <Icon size={120} />}
      </div>
      
      <div className="flex justify-between items-start mb-2 w-full relative z-10">
        <div className="flex items-center gap-3">
           {Icon && (
             <div className={`p-2 bg-white/5 rounded-lg border border-white/10 ${iconColorClass || 'text-blue-400'}`}>
               <Icon size={16} strokeWidth={2.5} />
             </div>
           )}
           <p className="text-slate-400 text-xs font-semibold tracking-wider uppercase">
             {title}
           </p>
        </div>
        
        {/* Trend Indicator */}
        <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-md border border-white/10 shadow-inner">
           {trend > 0 ? <TrendingUp size={12} className="text-emerald-400" /> : trend < 0 ? <TrendingDown size={12} className="text-rose-400" /> : <Minus size={12} className="text-slate-400" />}
           <span className={`text-[10px] font-bold ${trend > 0 ? 'text-emerald-400' : trend < 0 ? 'text-rose-400' : 'text-slate-400'}`}>
             {Math.abs(trend)}%
           </span>
        </div>
      </div>
      
      <div className="flex items-baseline gap-1.5 mt-auto pt-4 relative z-10">
        <h3 className="text-3xl lg:text-4xl font-black tracking-tight text-white tabular-nums drop-shadow-sm">
          {displayVal}
        </h3>
        {unit && <span className="text-slate-500 text-sm font-semibold uppercase">{unit}</span>}
      </div>
    </div>
  );
};

export default MetricCard;

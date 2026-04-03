import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const isAcc = payload[0].name === "Acceleration";
    const highlightColor = isAcc ? "text-purple-400" : "text-blue-400";
    
    return (
      <div className="bg-[#111827]/95 border border-white/5 p-4 rounded-xl shadow-2xl backdrop-blur-xl">
        <p className="text-slate-400 text-[10px] mb-1 font-bold uppercase tracking-wider">{label}</p>
        <p className="text-white font-black text-xl tracking-tight">
          {payload[0].name}: <span className={highlightColor}>{payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

const LiveCharts = ({ data = [] }) => {
  const chartData = data.slice(-60).map(point => ({
    ...point,
    timeLabel: new Date(point.timestamp).toLocaleTimeString([], {minute: '2-digit', second: '2-digit'})
  }));

  return (
    <div className="space-y-6 lg:space-y-8 flex-1 h-full flex flex-col justify-between">
      <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/5 p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
        <h3 className="text-slate-300 text-xs font-bold tracking-wider uppercase mb-6 flex items-center gap-3 relative z-10 w-full pl-2">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)] animate-pulse"></div>
          Live Speed (km/h)
        </h3>
        <div className="h-44 md:h-52 w-full relative z-10">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" strokeOpacity={0.03} vertical={false} />
              <XAxis dataKey="timeLabel" stroke="#475569" tick={{fontSize: 10, fill: '#64748b', fontWeight: 600}} tickMargin={12} axisLine={false} tickLine={false} />
              <YAxis stroke="#475569" tick={{fontSize: 10, fill: '#64748b', fontWeight: 600}} domain={[0, 120]} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#475569', strokeWidth: 1, strokeDasharray: '4 4', opacity: 0.3 }} />
              <Line 
                type="monotone" 
                dataKey="speed" 
                name="Speed"
                stroke="#3b82f6" 
                strokeWidth={3} 
                dot={false}
                activeDot={{ r: 6, fill: '#60a5fa', strokeBorder: 'none' }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/5 p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
        <h3 className="text-slate-300 text-xs font-bold tracking-wider uppercase mb-6 flex items-center gap-3 relative z-10 w-full pl-2">
          <div className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)] animate-pulse"></div>
          Acceleration (m/s²)
        </h3>
        <div className="h-44 md:h-52 w-full relative z-10">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
              <defs>
                <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" strokeOpacity={0.03} vertical={false} />
              <XAxis dataKey="timeLabel" stroke="#475569" tick={{fontSize: 10, fill: '#64748b', fontWeight: 600}} tickMargin={12} axisLine={false} tickLine={false} />
              <YAxis stroke="#475569" tick={{fontSize: 10, fill: '#64748b', fontWeight: 600}} domain={[-6, 6]} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#475569', strokeWidth: 1, strokeDasharray: '4 4', opacity: 0.3 }} />
              <Area 
                type="monotone" 
                dataKey="acceleration" 
                name="Acceleration"
                stroke="#a855f7" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorAcc)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default LiveCharts;

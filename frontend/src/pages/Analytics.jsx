import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart3, TrendingUp, AlertCircle, ShieldCheck, Zap } from 'lucide-react';
import MetricCard from '../components/MetricCard';

const scoreTrendData = [
  { name: 'Mon', score: 82 },
  { name: 'Tue', score: 86 },
  { name: 'Wed', score: 74 },
  { name: 'Thu', score: 91 },
  { name: 'Fri', score: 95 },
  { name: 'Sat', score: 92 },
  { name: 'Sun', score: 96 }
];

const eventFreqData = [
  { name: 'Harsh Braking', count: 12 },
  { name: 'Overspeeding', count: 8 },
  { name: 'Sharp Corner', count: 5 }
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-dark-bg/95 border border-dark-border p-4 rounded-xl shadow-[0_10px_40px_-5px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <p className="text-slate-500 text-[10px] mb-1 font-bold uppercase tracking-widest">{label}</p>
        <p className="text-white font-black text-xl tracking-tighter">
          {payload[0].name}: <span className="text-indigo-400">{payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

const Analytics = () => {
  return (
    <div className="flex-1 w-full max-w-[1600px] mx-auto p-4 md:p-6 lg:p-8 relative z-10 flex flex-col gap-6 lg:gap-8 animate-fade-in">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 w-full mb-2">
        <div>
          <h2 className="text-2xl lg:text-3xl font-black tracking-tight text-white mb-2 flex items-center gap-3">
            <BarChart3 className="text-purple-500" />
            Analytics & Insights
          </h2>
          <p className="text-sm text-slate-400 font-medium tracking-wide">Aggregate performance analysis and AI-driven behavior insights.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 flex-1">
        
        {/* Left Column (Charts & Metrics) */}
        <div className="xl:col-span-8 flex flex-col gap-6 lg:gap-8 h-full">
          
          {/* Top Metrics Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            <MetricCard title="Average Safety Score" value={88} unit="/ 100" icon={ShieldCheck} iconColorClass="text-emerald-400" trend={4.2} />
            <MetricCard title="Total Rides" value={24} unit="Trips" icon={TrendingUp} iconColorClass="text-blue-400" trend={12} />
            <MetricCard title="Common Infraction" value="Braking" unit="Harsh" icon={AlertCircle} iconColorClass="text-rose-400" trend={-3} />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 min-h-[400px]">
            
            {/* Score Trend Chart */}
            <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/5 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex flex-col group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
              <h3 className="text-slate-300 text-xs font-bold tracking-wider uppercase mb-6 flex items-center gap-3 pl-2">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)] animate-pulse"></div>
                Weekly Score Trend
              </h3>
              <div className="flex-1 w-full min-h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={scoreTrendData} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" strokeOpacity={0.05} vertical={false} />
                    <XAxis dataKey="name" stroke="#475569" tick={{fontSize: 10, fill: '#64748b', fontWeight: 600}} axisLine={false} tickLine={false} />
                    <YAxis stroke="#475569" tick={{fontSize: 10, fill: '#64748b', fontWeight: 600}} domain={[0, 100]} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: '#334155', opacity: 0.1 }} />
                    <Line type="monotone" dataKey="score" name="Score" stroke="#818cf8" strokeWidth={4} dot={{r: 4, fill: '#818cf8', strokeWidth: 0}} activeDot={{ r: 8, fill: '#a5b4fc' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Event Frequency Chart */}
            <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/5 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex flex-col group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
              <h3 className="text-slate-300 text-xs font-bold tracking-wider uppercase mb-6 flex items-center gap-3 pl-2">
                <div className="w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)] animate-pulse"></div>
                Event Frequency
              </h3>
              <div className="flex-1 w-full min-h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={eventFreqData} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" strokeOpacity={0.05} vertical={false} />
                    <XAxis dataKey="name" stroke="#475569" tick={{fontSize: 10, fill: '#64748b', fontWeight: 600}} axisLine={false} tickLine={false} />
                    <YAxis stroke="#475569" tick={{fontSize: 10, fill: '#64748b', fontWeight: 600}} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: '#334155', opacity: 0.2 }} />
                    <Bar dataKey="count" name="Count" fill="#fb7185" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

        </div>

        {/* Right Column (Insights Profile) */}
        <div className="xl:col-span-4 flex flex-col gap-6 lg:gap-8">
          
          <div className="bg-[#111827]/80 backdrop-blur-xl border border-indigo-500/30 rounded-2xl p-8 shadow-[0_8px_30px_rgba(79,70,229,0.15)] relative overflow-hidden flex flex-col h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col h-full">
              <h3 className="text-indigo-400 text-xs font-bold tracking-wider uppercase mb-8 flex items-center gap-2">
                <Zap size={16} className="text-yellow-400" />
                AI Behavioral Insights
              </h3>
              
              <div className="space-y-6 flex-1">
                  
                  <div className="border-l-[3px] border-emerald-500 pl-4 py-1">
                    <h4 className="text-slate-200 font-bold mb-1">Braking patterns improving</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">Your harsh braking incidents have dropped by 18% over the last 30 days. Smooth deceleration ensures less wear and safer rides.</p>
                  </div>

                  <div className="border-l-[3px] border-yellow-500 pl-4 py-1">
                    <h4 className="text-slate-200 font-bold mb-1">Evening overspeeding</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">System identified a tendency to exceed speed limits by 15% between 18:00 and 20:00 on weekdays. Recommend heightened awareness during commutes.</p>
                  </div>

                  <div className="border-l-[3px] border-indigo-500 pl-4 py-1">
                    <h4 className="text-slate-200 font-bold mb-1">Cornering stability</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">Your lean angle variation is extremely consistent. Excellent control during apex turns maintained over the historical baseline.</p>
                  </div>

                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <button className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold tracking-wide transition-colors shadow-lg">
                    Generate Full Report
                  </button>
                </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Analytics;

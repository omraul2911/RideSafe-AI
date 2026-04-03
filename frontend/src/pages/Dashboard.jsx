import React from 'react';
import { useOutletContext } from 'react-router-dom';
import MetricCard from '../components/MetricCard';
import LiveCharts from '../components/LiveCharts';
import AlertPanel from '../components/AlertPanel';
import SummaryModal from '../components/SummaryModal';
import ScoreGauge from '../components/ScoreGauge';
import { Activity, Gauge, Navigation, Play, Square, Timer } from 'lucide-react';

const Dashboard = () => {
  const { isRiding, data, summary, setSummary, toggleRide } = useOutletContext();

  const formatDuration = (sec) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Determine safety text and color for Hero card
  const isSafe = data.score >= 90;
  const isModerate = data.score >= 70 && data.score < 90;
  let statusText = "Risky Alert";
  let statusColor = "text-rose-300";
  if (isSafe) { statusText = "Safe Operation"; statusColor = "text-emerald-300"; }
  else if (isModerate) { statusText = "Moderate Risk"; statusColor = "text-yellow-300"; }

  return (
    <div className="flex-1 w-full max-w-[1600px] mx-auto p-4 md:p-6 lg:p-8 relative z-10 flex flex-col gap-6 lg:gap-8 animate-fade-in">
      
      {/* Top Header Row */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 w-full mb-2">
        <div>
          <h2 className="text-2xl lg:text-3xl font-black tracking-tight text-white mb-1">Live Telemetry</h2>
          <p className="text-sm text-slate-400 font-medium tracking-wide">Real-time breakdown of your current ride safe metrics.</p>
        </div>
        
        <div className="flex items-center gap-4 bg-[#111827]/80 backdrop-blur-xl border border-white/5 py-2.5 px-5 rounded-box shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
          <div className="flex items-center gap-2.5">
            <div className={`w-2 h-2 rounded-full ${isRiding ? 'bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.9)] animate-pulse' : 'bg-slate-500'}`}></div>
            <span className="font-bold text-slate-300 uppercase tracking-wider text-[11px]">
              {isRiding ? 'System Live' : 'System Offline'}
            </span>
          </div>
          <div className="w-[1px] h-6 bg-white/10 mx-1"></div>
          <div className="flex items-center gap-2">
            <Timer size={16} className="text-slate-500" />
            <span className="font-mono text-lg font-black tracking-tight text-white">{formatDuration(data.duration)}</span>
          </div>
          <div className="w-[1px] h-6 bg-white/10 mx-1"></div>
          <button 
            onClick={toggleRide}
            className={`p-2 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center ${
              isRiding 
                ? 'bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white border border-rose-500/20' 
                : 'bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500 hover:text-white border border-indigo-500/20'
            }`}
          >
            {isRiding ? <Square size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-1" />}
          </button>
        </div>
      </header>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 flex-1 pb-16">
        
        {/* Left Column (Metrics + Charts) */}
        <div className="xl:col-span-8 flex flex-col gap-6 lg:gap-8 h-full">
          
          {/* Metric Cards Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              <MetricCard title="Current Speed" value={data.telemetry.speed} unit="km/h" icon={Gauge} iconColorClass="text-blue-500" trend={isRiding ? 2.4 : 0} />
              <MetricCard title="Acceleration" value={data.telemetry.acceleration} unit="m/s²" icon={Activity} iconColorClass="text-purple-500" trend={isRiding ? -1.2 : 0} />
              <MetricCard title="Lean Angle" value={data.telemetry.leanAngle} unit="°" icon={Navigation} iconColorClass="text-emerald-500" trend={0} />
              <MetricCard title="Ride Time" value={formatDuration(data.duration)} unit="Min" />
          </div>

          {/* Charts Section */}
          <div className="flex-1 min-h-[500px]">
            <LiveCharts data={data.history} />
          </div>

        </div>

        {/* Right Column (Hero Card + Alerts) */}
        <div className="xl:col-span-4 flex flex-col gap-6 lg:gap-8">
          
          {/* Purple Gradient Hero Card */}
          <div className="bg-[#111827]/80 backdrop-blur-xl border border-indigo-500/30 rounded-2xl p-6 shadow-[0_8px_30px_rgba(79,70,229,0.15)] relative overflow-hidden flex flex-col items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent pointer-events-none"></div>
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="flex justify-between items-start w-full mb-4 relative z-10">
                <h3 className="text-slate-300 text-xs font-bold tracking-wider uppercase">Safety Score</h3>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${statusColor} bg-white/5 px-2.5 py-1 rounded-md border border-white/10`}>
                    {statusText}
                </span>
            </div>
            
            <div className="w-full relative z-10 flex justify-center mt-2">
              <ScoreGauge score={data.score} />
            </div>
          </div>

          {/* Alerts Panel */}
          <div className="flex-1 min-h-[400px]">
            <AlertPanel events={data.events} />
          </div>

        </div>

      </div>

      {summary && <SummaryModal summary={summary} onClose={() => setSummary(null)} />}
    </div>
  );
};

export default Dashboard;

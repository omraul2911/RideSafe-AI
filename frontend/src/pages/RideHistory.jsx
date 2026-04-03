import React, { useState } from 'react';
import { History, ChevronDown, ChevronUp, AlertTriangle, ShieldCheck } from 'lucide-react';

const mockRides = [
  {
    id: 1,
    date: '2026-03-28 14:30',
    duration: '45 Min',
    score: 92,
    risk: 'Safe',
    events: { harshBraking: 1, overspeeding: 0, sharpCornering: 1 }
  },
  {
    id: 2,
    date: '2026-03-27 09:15',
    duration: '22 Min',
    score: 74,
    risk: 'Moderate',
    events: { harshBraking: 3, overspeeding: 2, sharpCornering: 2 }
  },
  {
    id: 3,
    date: '2026-03-25 18:45',
    duration: '12 Min',
    score: 55,
    risk: 'Risky',
    events: { harshBraking: 5, overspeeding: 4, sharpCornering: 3 }
  },
  {
    id: 4,
    date: '2026-03-23 08:30',
    duration: '34 Min',
    score: 96,
    risk: 'Safe',
    events: { harshBraking: 0, overspeeding: 0, sharpCornering: 1 }
  }
];

const RideHistory = () => {
  const [expandedId, setExpandedId] = useState(null);

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'Safe': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'Moderate': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'Risky': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  return (
    <div className="flex-1 w-full max-w-[1200px] mx-auto p-4 md:p-6 lg:p-8 relative z-10 flex flex-col gap-8 animate-fade-in">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 w-full mb-2">
        <div>
          <h2 className="text-2xl lg:text-3xl font-black tracking-tight text-white mb-2 flex items-center gap-3">
            <History className="text-indigo-500" />
            Ride History
          </h2>
          <p className="text-sm text-slate-400 font-medium tracking-wide">Review your past telemetry logs and safety performance.</p>
        </div>
      </header>

      <div className="bg-[#111827]/80 border border-white/5 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] backdrop-blur-xl">
        <div className="grid grid-cols-5 p-6 bg-white/5 border-b border-white/5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          <div className="col-span-1">Date</div>
          <div className="col-span-1">Duration</div>
          <div className="col-span-1">Final Score</div>
          <div className="col-span-1">Risk Level</div>
          <div className="col-span-1 text-right">Details</div>
        </div>

        <div className="flex flex-col">
          {mockRides.map(ride => {
            const isExpanded = expandedId === ride.id;
            
            return (
              <React.Fragment key={ride.id}>
                {/* Row */}
                <div 
                  onClick={() => setExpandedId(isExpanded ? null : ride.id)}
                  className={`grid grid-cols-5 p-6 items-center border-b border-white/5 cursor-pointer transition-colors hover:bg-white/5 ${isExpanded ? 'bg-white/5' : ''}`}
                >
                  <div className="col-span-1 font-semibold text-slate-300 text-sm tracking-wide">{ride.date}</div>
                  <div className="col-span-1 text-slate-400 font-mono text-sm">{ride.duration}</div>
                  <div className="col-span-1 font-black text-white text-lg tabular-nums">{ride.score}</div>
                  <div className="col-span-1">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${getRiskColor(ride.risk)}`}>
                      {ride.risk}
                    </span>
                  </div>
                  <div className="col-span-1 flex justify-end text-slate-500 hover:text-white transition-colors">
                    {isExpanded ? <ChevronUp /> : <ChevronDown />}
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="bg-slate-950/30 p-8 border-b border-slate-700/50 shadow-inner grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
                    
                    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                      <h4 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                        <AlertTriangle size={14} className="text-yellow-500" />
                        Event Breakdown
                      </h4>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                          <span className="text-sm font-medium text-slate-300">Harsh Braking</span>
                          <span className="text-lg font-mono font-bold text-rose-400">{ride.events.harshBraking}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                          <span className="text-sm font-medium text-slate-300">Overspeeding</span>
                          <span className="text-lg font-mono font-bold text-rose-400">{ride.events.overspeeding}</span>
                        </div>
                        <div className="flex justify-between items-center pb-1">
                          <span className="text-sm font-medium text-slate-300">Sharp Cornering</span>
                          <span className="text-lg font-mono font-bold text-orange-400">{ride.events.sharpCornering}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-indigo-500/20 rounded-2xl p-6 flex flex-col justify-center items-center text-center">
                       <ShieldCheck size={48} className={`mb-4 ${ride.score >= 90 ? 'text-emerald-400' : ride.score >= 70 ? 'text-yellow-400' : 'text-rose-400'}`} />
                       <h3 className="text-4xl font-black text-white mb-2">{ride.score}<span className="text-lg text-slate-500 font-medium">/100</span></h3>
                       <p className="text-sm text-indigo-200/70 font-medium">
                         {ride.score >= 90 ? "Excellent ride. Minimum risks detected." : ride.score >= 70 ? "Good ride, but minor improvements needed." : "Multiple critical risk vectors detected."}
                       </p>
                    </div>

                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RideHistory;

import React from 'react';
import { X, CheckCircle } from 'lucide-react';

const SummaryModal = ({ summary, onClose }) => {
  if (!summary) return null;

  const { score, events, duration } = summary;
  const isSafe = score >= 90;
  const isModerate = score >= 70 && score < 90;
  
  let category = "Risky Ride";
  let color = "text-rose-500";
  if (isSafe) { category = "Safe Ride"; color = "text-emerald-500"; }
  else if (isModerate) { category = "Moderate Ride"; color = "text-yellow-500"; }

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm animate-fade-in">
      <div className="bg-dark-card border border-dark-border w-full max-w-2xl rounded-2xl shadow-2xl relative overflow-hidden transform transition-all">
        {/* Header */}
        <div className="p-6 border-b border-dark-border flex justify-between items-center bg-slate-900/40 relative">
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center justify-center w-full gap-2">
            Post-Ride Summary
          </h2>
          <button onClick={onClose} className="absolute right-6 p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 flex flex-col items-center justify-center text-center shadow-inner">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-3">Final Safety Score</span>
              <span className={`text-7xl font-black font-mono tracking-tighter ${color} drop-shadow-md`}>{score}</span>
              <span className={`mt-4 font-bold text-sm px-5 py-1.5 rounded-full bg-slate-900 shadow-sm border border-slate-700 ${color}`}>
                {category}
              </span>
            </div>
            
            <div className="space-y-4 flex flex-col justify-center">
              <div className="flex justify-between items-center bg-slate-800/30 border border-slate-700/30 p-4 rounded-xl">
                <span className="text-slate-400 font-medium">Total Duration</span>
                <span className="text-xl font-mono text-slate-200">{formatDuration(duration)}</span>
              </div>
              <div className="flex justify-between items-center bg-slate-800/30 border border-slate-700/30 p-4 rounded-xl">
                <span className="text-slate-400 font-medium">Unsafe Events</span>
                <span className="text-xl font-mono text-rose-400">{events.length}</span>
              </div>
            </div>
          </div>

          <div className="bg-emerald-950/20 rounded-xl p-6 border border-emerald-900/30 relative overflow-hidden text-center">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <CheckCircle size={64} className="text-emerald-500" />
            </div>
            <h3 className="text-emerald-400 font-semibold mb-3 flex items-center justify-center gap-2">
              <CheckCircle size={18} /> AI Generated Insights
            </h3>
            <p className="text-slate-300 leading-relaxed text-sm relative z-10">
              {events.length === 0 
                ? "Perfect metrics! You maintained safe speeds, handled corners smoothly, and planned your braking gracefully. Keep setting a great example for other riders!" 
                : score > 70 
                  ? "Good ride overall, though some minor infractions were detected. Try to anticipate stops earlier to avoid harsh braking and watch your lean angle on sharp turns."
                  : "Multiple dangerous events detected! Frequent overspeeding and harsh braking incidents severely reduced your safety score. Please reduce your overall speed and ensure a safe following distance."}
            </p>
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-6 border-t border-dark-border bg-slate-900/60 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold tracking-wide transition-colors shadow-lg shadow-blue-500/20"
          >
            Close Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default SummaryModal;

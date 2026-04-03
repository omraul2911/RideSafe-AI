import React from 'react';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';

const AlertPanel = ({ events }) => {

  const accentColorStyles = {
    rose: {
        bg: 'bg-rose-500/10',
        hoverBg: 'hover:bg-rose-500/20',
        border: 'border-rose-500/20',
        borderLeft: '#f43f5e',
        iconBg: 'bg-rose-500/20',
        iconColor: 'text-rose-400',
        badgeColor: 'text-rose-400',
        badgeBg: 'bg-rose-500/10',
        badgeBorder: 'border-rose-500/20'
    },
    orange: {
        bg: 'bg-orange-500/10',
        hoverBg: 'hover:bg-orange-500/20',
        border: 'border-orange-500/20',
        borderLeft: '#f97316',
        iconBg: 'bg-orange-500/20',
        iconColor: 'text-orange-400',
        badgeColor: 'text-orange-400',
        badgeBg: 'bg-orange-500/10',
        badgeBorder: 'border-orange-500/20'
    }
  };

  return (
    <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/5 p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex flex-col h-full max-h-[800px] relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
      
      <h3 className="text-slate-300 text-xs font-bold tracking-wider uppercase mb-6 flex items-center w-full gap-3 relative z-10 pl-2">
        <div className="w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)] animate-pulse"></div>
        Alert System
      </h3>
      
      <div className="flex-1 overflow-y-auto pr-2 space-y-4 scroll-smooth relative z-10 custom-scrollbar">
        {events.length === 0 ? (
          <div className="flex flex-col items-center justify-center opacity-50 mt-16">
            <Info size={48} strokeWidth={1.5} className="text-slate-500 mb-4" />
            <div className="text-slate-400 font-medium text-sm text-center tracking-wide flex flex-col gap-1">
              <span>NO CRITICAL ALERTS</span>
              <span className="text-xs uppercase opacity-70">Parameters Nominal</span>
            </div>
          </div>
        ) : (
          events.map((evt, idx) => {
            const isCritical = evt.penalty <= -10;
            const style = isCritical ? accentColorStyles.rose : accentColorStyles.orange;
            const IconEl = isCritical ? AlertCircle : AlertTriangle;
            
            return (
              <div 
                key={evt.timestamp + idx} 
                className={`${style.bg} border ${style.border} ${style.hoverBg} p-5 rounded-xl flex items-start gap-4 animate-fade-in-up transition-all relative overflow-hidden`}
                style={{ borderLeft: `3px solid ${style.borderLeft}` }}
              >
                <div className={`p-2.5 rounded-xl flex-shrink-0 ${style.iconBg} ${style.iconColor}`}>
                  <IconEl size={20} className={isCritical ? "animate-pulse" : ""} strokeWidth={2} />
                </div>
                <div className="w-full">
                  <p className="text-slate-200 font-semibold text-sm leading-snug mb-3 tracking-wide">{evt.message}</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-slate-500 font-mono font-semibold">
                      {new Date(evt.timestamp).toLocaleTimeString([], {minute: '2-digit', second: '2-digit'})}
                    </span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${style.badgeColor} ${style.badgeBg} px-2.5 py-1 rounded-md border ${style.badgeBorder}`}>
                      Score {evt.penalty}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default AlertPanel;

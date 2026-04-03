import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, History, BarChart3, Settings, ShieldCheck } from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="w-[280px] h-full bg-dark-bg/95 border-r border-dark-border/60 flex flex-col hidden lg:flex backdrop-blur-xl relative z-40">
      {/* Logo */}
      <div className="h-20 px-8 flex items-center gap-4 border-b border-dark-border/40">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2.5 rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.4)]">
          <ShieldCheck size={24} className="text-white drop-shadow-sm" strokeWidth={2.5} />
        </div>
        <div>
            <h1 className="text-xl font-black tracking-tight text-white m-0 leading-none">RideSafe AI</h1>
            <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest mt-1 opacity-80">Telemetry</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-8 space-y-2">
        <p className="text-[10px] font-bold tracking-widest text-slate-500 uppercase px-4 mb-5">Main Menu</p>
        
        <NavLink 
          to="/dashboard"
          className={({ isActive }) => 
            `w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl border-l-[3px] transition-all font-semibold ${
              isActive 
                ? 'bg-gradient-to-r from-indigo-500/10 to-purple-500/5 text-indigo-400 border-indigo-500 shadow-[inset_0_0_20px_rgba(99,102,241,0.05)]' 
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 group'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <LayoutDashboard size={20} strokeWidth={2.5} className={!isActive ? "group-hover:text-slate-300 transition-colors" : ""} />
              <span className="tracking-wide text-sm">Dashboard</span>
            </>
          )}
        </NavLink>

        <NavLink 
          to="/ride-history"
          className={({ isActive }) => 
            `w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl border-l-[3px] transition-all font-semibold ${
              isActive 
                ? 'bg-gradient-to-r from-indigo-500/10 to-purple-500/5 text-indigo-400 border-indigo-500 shadow-[inset_0_0_20px_rgba(99,102,241,0.05)]' 
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 group'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <History size={20} strokeWidth={2.5} className={!isActive ? "group-hover:text-slate-300 transition-colors" : ""} />
              <span className="tracking-wide text-sm">Ride History</span>
            </>
          )}
        </NavLink>

        <NavLink 
          to="/analytics"
          className={({ isActive }) => 
            `w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl border-l-[3px] transition-all font-semibold ${
              isActive 
                ? 'bg-gradient-to-r from-indigo-500/10 to-purple-500/5 text-indigo-400 border-indigo-500 shadow-[inset_0_0_20px_rgba(99,102,241,0.05)]' 
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 group'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <BarChart3 size={20} strokeWidth={2.5} className={!isActive ? "group-hover:text-slate-300 transition-colors" : ""} />
              <span className="tracking-wide text-sm">Analytics</span>
            </>
          )}
        </NavLink>
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-dark-border/40 flex items-center justify-between">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-900/40 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold uppercase text-sm">
                OR
            </div>
            <div className="flex flex-col">
                <span className="text-xs font-bold text-white tracking-wide">Rider Protocol</span>
                <span className="text-[10px] text-slate-500">Premium Plan</span>
            </div>
        </div>
        <button className="p-2 text-slate-400 hover:text-white transition-colors">
          <Settings size={18} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

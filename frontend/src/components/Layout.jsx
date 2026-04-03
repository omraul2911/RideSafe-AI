import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout = ({ context }) => {
  return (
    <div className="flex h-screen w-full bg-[#050B14] text-slate-200 overflow-hidden font-sans selection:bg-blue-500/30">
      <Sidebar />
      <main className="flex-1 flex flex-col items-center justify-start h-full overflow-y-auto relative custom-scrollbar w-full">
        {/* Top Gradient Underlay */}
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none z-0"></div>
        
        {/* Centered Content Wrapper */}
        <div className="w-full max-w-[1600px] flex-1 flex flex-col relative z-10 transition-all duration-300">
          <Outlet context={context} />
        </div>
      </main>
    </div>
  );
};

export default Layout;

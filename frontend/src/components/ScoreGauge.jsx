import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { ShieldCheck, ShieldAlert, AlertTriangle } from 'lucide-react';

const ScoreGauge = ({ score }) => {
  const [displayScore, setDisplayScore] = useState(score);

  // Smooth numerical transition instead of jumping
  useEffect(() => {
    setDisplayScore(score);
  }, [score]);

  const isSafe = displayScore >= 90;
  const isModerate = displayScore >= 70 && displayScore < 90;
  
  let color = '#f43f5e'; // rose-500
  let category = 'Risky';
  let glowClass = 'shadow-[0_0_50px_rgba(244,63,94,0.15)]';
  let Icon = ShieldAlert;

  if (isSafe) {
    color = '#10b981'; // emerald-500
    category = 'Safe';
    glowClass = 'shadow-[0_0_50px_rgba(16,185,129,0.15)]';
    Icon = ShieldCheck;
  } else if (isModerate) {
    color = '#eab308'; // yellow-500
    category = 'Moderate';
    glowClass = 'shadow-[0_0_50px_rgba(234,179,8,0.15)]';
    Icon = AlertTriangle;
  }

  const data = [
    { name: 'Score', value: displayScore },
    { name: 'Remaining', value: 100 - displayScore },
  ];

  return (
    <div className={`w-full flex justify-center flex-col items-center relative transition-all duration-700 opacity-90 hover:opacity-100 group`}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] p-8 opacity-10 pointer-events-none transition-transform duration-700 group-hover:scale-110">
        <Icon size={180} />
      </div>

      <div className="z-10 text-center mb-[-20px] w-full mt-4">
        <h2 className="text-white/60 font-bold tracking-widest uppercase text-xs mb-2 flex items-center justify-center gap-2">
            Current Assessment
        </h2>
      </div>
      
      <div className="relative w-full h-[220px] md:h-[260px] max-w-[450px] z-10 flex flex-col items-center justify-end pb-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="100%"
              startAngle={180}
              endAngle={0}
              innerRadius="75%"
              outerRadius="100%"
              paddingAngle={0}
              dataKey="value"
              stroke="none"
              isAnimationActive={true}
              animationDuration={800}
            >
              <Cell fill={color} />
              <Cell fill="#1A2639" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        <div className="absolute bottom-6 flex flex-col items-center">
            <span className="text-7xl font-black font-sans tracking-tighter tabular-nums drop-shadow-md transition-colors duration-500" style={{ color }}>
                {displayScore}
            </span>
            <span className="px-5 py-1.5 mt-3 rounded-full text-xs font-bold uppercase tracking-widest border transition-colors duration-500 backdrop-blur-md flex items-center gap-1.5" 
              style={{ backgroundColor: `${color}15`, borderColor: `${color}40`, color }}>
                <Icon size={14} />
                {category} Status
            </span>
        </div>
      </div>
    </div>
  );
};

export default ScoreGauge;

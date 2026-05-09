import React from 'react';
interface Props { level: number; color: string; }
export const Swatch: React.FC<Props> = ({ level, color }) => (
  <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-slate-200">
    <div className="w-12 h-12 rounded shadow-inner" style={{ backgroundColor: color }} />
    <div className="flex-1">
      <p className="font-bold text-slate-800">{level}</p>
      <p className="font-mono text-xs text-slate-500 uppercase">{color}</p>
    </div>
  </div>
);
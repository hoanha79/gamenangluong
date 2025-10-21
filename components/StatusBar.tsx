
import React from 'react';
import { CO2Icon, LeafIcon } from './icons';

interface StatusBarProps {
  co2Level: number;
  greenPoints: number;
}

const StatusBar: React.FC<StatusBarProps> = ({ co2Level, greenPoints }) => {
  const co2Percentage = (co2Level / 1000) * 100;

  return (
    <div className="absolute top-4 left-4 right-4 bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-lg flex items-center justify-between z-20 gap-8">
      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
          <h2 className="text-sm font-bold text-slate-700 flex items-center">
            <CO2Icon className="w-5 h-5 mr-2 text-gray-500" />
            <span>Khí thải CO₂</span>
          </h2>
          <span className="text-sm font-bold text-slate-600">{co2Level} ppm</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-gradient-to-r from-red-500 to-yellow-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${co2Percentage}%` }}
          ></div>
        </div>
      </div>
      <div className="flex items-center gap-3 bg-green-100 px-4 py-2 rounded-lg">
         <LeafIcon className="w-8 h-8 text-green-600" />
         <div>
            <h2 className="text-sm font-bold text-green-800">Điểm Xanh</h2>
            <span className="text-2xl font-bold text-green-700">{greenPoints}</span>
         </div>
      </div>
    </div>
  );
};

export default StatusBar;

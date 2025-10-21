
import React, { useState } from 'react';
import { EnergyType, MiniGame } from '../types';
import { EnergyIcon } from './icons';

interface MiniGameModalProps {
  game: MiniGame;
  onClose: () => void;
  onComplete: (success: boolean) => void;
}

// Simple placeholder minigame
const GameContent: React.FC<{ type: EnergyType; onWin: () => void }> = ({ type, onWin }) => {
  const [clicks, setClicks] = useState(0);
  const clicksNeeded = 5;

  const handleClick = () => {
    if (clicks + 1 >= clicksNeeded) {
      onWin();
    } else {
      setClicks(clicks + 1);
    }
  };

  const getInstructions = () => {
    switch (type) {
      case EnergyType.SOLAR:
        return "Nhấp chuột 5 lần để lắp đặt các tấm pin mặt trời!";
      case EnergyType.WIND:
        return "Nhấp chuột 5 lần để dựng turbine gió!";
      case EnergyType.HYDRO:
        return "Nhấp chuột 5 lần để xây dựng đập thủy điện!";
      case EnergyType.BIOMASS:
        return "Nhấp chuột 5 lần để khởi động nhà máy sinh khối!";
      default:
        return "";
    }
  };

  return (
    <div className="text-center">
      <p className="text-lg mb-4 text-slate-600">{getInstructions()}</p>
      <div className="w-full bg-gray-200 rounded-full h-6 mb-4">
        <div 
          className="bg-blue-500 h-6 rounded-full transition-all duration-300" 
          style={{ width: `${(clicks / clicksNeeded) * 100}%` }}
        />
      </div>
      <button
        onClick={handleClick}
        className="mt-4 px-8 py-4 bg-yellow-400 text-yellow-900 font-bold rounded-xl text-3xl transform hover:scale-105 transition-transform"
      >
        Lắp đặt!
      </button>
      <p className="mt-2 text-sm text-slate-500">Đã hoàn thành: {clicks} / {clicksNeeded}</p>
    </div>
  );
};

const MiniGameModal: React.FC<MiniGameModalProps> = ({ game, onClose, onComplete }) => {

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md m-4 transform transition-all animate-jump-in">
        <div className="flex items-center justify-center mb-6">
          <EnergyIcon type={game.type} className="w-12 h-12 text-blue-500" />
          <h2 className="text-3xl font-bold ml-4 text-slate-800">
            Nhiệm vụ: Năng lượng {game.type}
          </h2>
        </div>
        
        <GameContent type={game.type} onWin={() => onComplete(true)} />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MiniGameModal;

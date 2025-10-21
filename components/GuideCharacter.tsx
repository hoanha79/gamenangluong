
import React from 'react';

interface GuideCharacterProps {
  message: string;
}

const GuideCharacter: React.FC<GuideCharacterProps> = ({ message }) => {
  return (
    <div className="absolute bottom-4 left-4 w-80 z-20 flex items-end gap-2">
      <div className="w-24 h-24 bg-orange-400 rounded-full flex items-center justify-center text-5xl animate-bounce shadow-lg border-4 border-white">
        😼
      </div>
      <div className="flex-1 bg-white p-4 rounded-xl rounded-bl-none shadow-lg relative">
        <p className="text-sm text-slate-800 font-medium">{message}</p>
        <div className="absolute left-0 bottom-0 w-0 h-0 border-l-[10px] border-l-transparent border-b-[15px] border-b-white transform -translate-x-full"></div>
      </div>
    </div>
  );
};

export default GuideCharacter;

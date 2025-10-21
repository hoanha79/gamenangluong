
import React from 'react';
import { CityLocation, EnergyType } from '../types';
import { EnergyIcon } from './icons';

interface CityMapProps {
  locations: CityLocation[];
  onLocationClick: (location: CityLocation) => void;
}

const LocationPin: React.FC<{ location: CityLocation, onClick: () => void }> = ({ location, onClick }) => {
    const isInstalled = location.installedEnergy !== null;
    return (
        <div 
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
            style={{ top: location.position.top, left: location.position.left }}
            onClick={onClick}
        >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg border-4 border-white
                ${isInstalled ? 'bg-green-500' : 'bg-blue-500 hover:bg-blue-600 animate-pulse'}`}
            >
                {isInstalled ? 
                    <EnergyIcon type={location.installedEnergy as EnergyType} className="w-7 h-7 text-white" /> :
                    <EnergyIcon type={location.allowedEnergy} className="w-7 h-7 text-white" />
                }
            </div>
            <div className="absolute bottom-full mb-2 w-max max-w-xs p-2 text-center text-sm bg-black/70 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none transform -translate-x-1/2 left-1/2">
                {location.name}
                {!isInstalled && <span className="block text-xs text-yellow-300">Nhấp để lắp đặt</span>}
                {isInstalled && <span className="block text-xs text-green-300">Đã lắp đặt Cấp {location.level}</span>}
            </div>
        </div>
    );
};


const CityMap: React.FC<CityMapProps> = ({ locations, onLocationClick }) => {
  return (
    <div className="relative w-full h-full bg-green-200 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/light-sketch.png')] opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-full h-1/4 bg-green-300"></div>
      <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-gray-400 opacity-20 rounded-full"></div>
      
      {/* Cityscape elements */}
      <div className="absolute bottom-1/4 left-1/3 w-40 h-1/3 bg-gray-400 rounded-t-lg shadow-inner"></div>
      <div className="absolute bottom-1/4 right-1/4 w-32 h-1/2 bg-gray-400 rounded-t-lg shadow-inner"></div>
      
      {/* The interactive locations */}
      {locations.map((loc) => (
        <LocationPin key={loc.id} location={loc} onClick={() => onLocationClick(loc)} />
      ))}
    </div>
  );
};

export default CityMap;

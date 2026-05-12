import React from 'react';
import { useActiveFarm } from '../../context/ActiveFarmContext';

const TopBar = () => {
  const { activeFarm, farms, changeActiveFarm } = useActiveFarm();

  return (
    <header className="bg-green-600 text-white p-4 flex justify-between items-center sticky top-0 z-50 shadow-md">
      <div className="text-xl font-bold tracking-tight">Agroo</div>
      
      <div className="flex items-center gap-2 bg-green-700 rounded-lg px-3 py-1.5 border border-green-500 shadow-inner">
        <label htmlFor="farm-select" className="text-xs uppercase font-semibold text-green-200">Farm:</label>
        <select
          id="farm-select"
          className="bg-transparent text-white font-medium focus:outline-none cursor-pointer text-sm"
          value={activeFarm?.id || ''}
          onChange={(e) => {
            const farm = farms.find(f => f.id === parseInt(e.target.value));
            if (farm) changeActiveFarm(farm);
          }}
        >
          {farms.length === 0 && <option value="" disabled>No farms</option>}
          {farms.map((farm) => (
            <option key={farm.id} value={farm.id} className="text-gray-900">
              {farm.name}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
};

export default TopBar;

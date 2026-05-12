import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, NavLink } from 'react-router-dom';
import { BookOpen, Store, CloudSun } from 'lucide-react';
import TopBar from './components/layout/TopBar';
import KhataPage from './pages/KhataPage';
import { useActiveFarm } from './context/ActiveFarmContext';

function App() {
  const { setFarms } = useActiveFarm();

  // Mock initial farm data loading (will be replaced by API call)
  useEffect(() => {
    setFarms([
      { id: 1, name: 'Sukhdev Farm', location: 'Indore' },
      { id: 2, name: 'Green Acres', location: 'Bhopal' },
    ]);
  }, [setFarms]);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 pb-20">
        <TopBar />
        <main>
          <Routes>
            <Route path="/khata" element={<KhataPage />} />
            <Route path="/" element={<Navigate to="/khata" replace />} />
          </Routes>
        </main>

        {/* ── Mobile Bottom Navigation ──────────────────── */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-1.5 flex justify-around items-center h-16 z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
          <NavLink
            to="/khata"
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition-colors ${
                isActive ? 'text-emerald-600' : 'text-gray-400 hover:text-gray-600'
              }`
            }
          >
            <BookOpen size={20} />
            <span className="text-[10px] font-bold uppercase">Khata</span>
          </NavLink>
          <NavLink
            to="/mandi"
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition-colors ${
                isActive ? 'text-emerald-600' : 'text-gray-400 hover:text-gray-600'
              }`
            }
          >
            <Store size={20} />
            <span className="text-[10px] font-bold uppercase">Mandi</span>
          </NavLink>
          <NavLink
            to="/weather"
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition-colors ${
                isActive ? 'text-emerald-600' : 'text-gray-400 hover:text-gray-600'
              }`
            }
          >
            <CloudSun size={20} />
            <span className="text-[10px] font-bold uppercase">Weather</span>
          </NavLink>
        </nav>
      </div>
    </Router>
  );
}

export default App;

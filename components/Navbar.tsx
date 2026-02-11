
import React from 'react';

interface NavbarProps {
  onHome: () => void;
  onStudio: () => void;
  activeView: string;
}

const Navbar: React.FC<NavbarProps> = ({ onHome, onStudio, activeView }) => {
  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={onHome}
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white group-hover:bg-indigo-700 transition-colors">
            <i className="fa-solid fa-house-chimney-window text-xl"></i>
          </div>
          <div>
            <h1 className="font-bold text-lg leading-none text-gray-900">Interior AI</h1>
            <span className="text-xs text-indigo-600 font-medium tracking-wide">SMART REDESIGN</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={onHome}
            className={`font-medium transition-colors ${activeView === 'dashboard' ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={onStudio}
            className={`font-medium transition-colors ${activeView === 'studio' ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}
          >
            Design Studio
          </button>
          <button className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
            History
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
            <i className="fa-regular fa-bell text-xl"></i>
          </button>
          <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden border">
            <img src="https://picsum.photos/seed/user1/100/100" alt="User Profile" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

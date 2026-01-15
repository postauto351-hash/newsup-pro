
import React from 'react';
import { Menu, Search, User, Newspaper, PlusCircle } from 'lucide-react';

interface HeaderProps {
  onNavigate: (page: 'home' | 'admin') => void;
  currentPage: string;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="bg-blue-900 text-white py-1 px-4 text-xs font-medium">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span>{today}</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-200">Contact</a>
            <a href="#" className="hover:text-blue-200">About</a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full lg:hidden">
              <Menu size={24} />
            </button>
            <div 
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => onNavigate('home')}
            >
              <div className="bg-red-600 p-2 rounded">
                <Newspaper className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tighter news-title text-gray-900 group-hover:text-red-600 transition-colors">
                  NEWS<span className="text-red-600 group-hover:text-gray-900">UP</span> PRO
                </h1>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 -mt-1 font-bold">The Daily Chronicle</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-8 font-semibold text-gray-700">
            <button 
              onClick={() => onNavigate('home')}
              className={`hover:text-red-600 transition-colors ${currentPage === 'home' ? 'text-red-600 border-b-2 border-red-600' : ''}`}
            >
              Home
            </button>
            <button className="hover:text-red-600 transition-colors">World</button>
            <button className="hover:text-red-600 transition-colors">Politics</button>
            <button className="hover:text-red-600 transition-colors">Tech</button>
            <button 
              onClick={() => onNavigate('admin')}
              className={`flex items-center gap-1 hover:text-red-600 transition-colors ${currentPage === 'admin' ? 'text-red-600 border-b-2 border-red-600' : ''}`}
            >
              <PlusCircle size={18} />
              Admin
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Search size={20} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <User size={20} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

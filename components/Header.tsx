
import React, { useContext, useState, useRef, useEffect } from 'react';
import { AppContext } from '../App';
import { ChevronDownIcon, LogoutIcon } from './common/Icons';

const Header: React.FC = () => {
  const context = useContext(AppContext);
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!context) {
    return null;
  }

  const { currentUser, logout } = context;

  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Chào buổi sáng';
    if (hours < 18) return 'Chào buổi chiều';
    return 'Chào buổi tối';
  }

  return (
    <header className="flex items-center justify-between h-20 px-4 sm:px-6 bg-white border-b border-gray-200">
        <div>
            <h1 className="text-xl font-semibold text-gray-800">{getGreeting()}, {currentUser.name}!</h1>
            <p className="text-sm text-gray-500">Đây là trang quản trị của bạn.</p>
        </div>
      <div className="flex items-center space-x-4">
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setDropdownOpen(prev => !prev)}
            className="flex items-center space-x-2 bg-gray-100 border border-gray-300 rounded-md py-2 px-3 text-sm font-medium text-gray-700 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <span>{currentUser.name} ({currentUser.role})</span>
            <ChevronDownIcon className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  logout();
                  setDropdownOpen(false);
                }}
                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <LogoutIcon className="w-5 h-5 mr-3 text-gray-500" />
                Đăng xuất
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
import React, { useContext } from 'react';
import { DashboardIcon, CustomerIcon, OrderIcon, ChartBarIcon, UserGroupIcon } from './common/Icons';
import { AppContext } from '../App';
import { UserRole } from '../types';

type View = 'dashboard' | 'customers' | 'orders' | 'reports' | 'userManagement';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const context = useContext(AppContext);
  const currentUser = context?.currentUser;

  const navItems = [
    { id: 'dashboard', label: 'Bảng điều khiển', icon: <DashboardIcon /> },
    { id: 'customers', label: 'Khách hàng', icon: <CustomerIcon /> },
    { id: 'orders', label: 'Đơn hàng', icon: <OrderIcon /> },
    { id: 'reports', label: 'Báo cáo', icon: <ChartBarIcon /> },
  ];

  if (currentUser?.role === UserRole.ADMIN) {
    navItems.push({ id: 'userManagement', label: 'Quản lý Người dùng', icon: <UserGroupIcon /> });
  }


  return (
    <div className="w-16 md:w-64 bg-gray-800 text-white flex flex-col">
      <div className="flex items-center justify-center md:justify-start md:px-6 h-20 border-b border-gray-700">
        <div className="bg-indigo-500 rounded-full w-8 h-8 flex items-center justify-center">
            <span className="text-white font-bold text-lg">C</span>
        </div>
        <span className="hidden md:block ml-3 font-semibold text-xl">CRM</span>
      </div>
      <nav className="flex-1 px-2 md:px-4 py-4 space-y-2">
        {navItems.map(item => (
          <a
            key={item.id}
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setCurrentView(item.id as View);
            }}
            className={`flex items-center justify-center md:justify-start p-3 rounded-lg transition-colors duration-200 ${
              currentView === item.id
                ? 'bg-indigo-600 text-white'
                : 'text-gray-400 hover:bg-gray-700 hover:text-white'
            }`}
          >
            {item.icon}
            <span className="hidden md:block ml-4">{item.label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
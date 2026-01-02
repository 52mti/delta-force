
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Zap, Users, MessageSquare, ClipboardList, User, Terminal } from 'lucide-react';
import { Role } from '../types';

interface NavbarProps {
  role: Role;
}

const Navbar: React.FC<NavbarProps> = ({ role }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const clientItems = [
    { label: '首页', icon: <Zap size={24} />, path: '/' },
    { label: '打手', icon: <Users size={24} />, path: '/operators' },
    { label: '客服', icon: <MessageSquare size={24} />, path: '/service' },
    { label: '订单', icon: <ClipboardList size={24} />, path: '/orders' },
    { label: '我的', icon: <User size={24} />, path: '/profile' },
  ];

  const operatorItems = [
    { label: '接单', icon: <Terminal size={24} />, path: '/worker' },
    { label: '订单', icon: <ClipboardList size={24} />, path: '/orders' },
    { label: '我的', icon: <User size={24} />, path: '/profile' },
  ];

  const items = role === 'CLIENT' ? clientItems : operatorItems;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#020617]/90 backdrop-blur-lg border-t border-white/5 px-4 py-2 flex justify-around items-center z-50">
      {items.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center py-1 transition-all duration-300 ${
              isActive ? 'text-[#84cc16] scale-110' : 'text-slate-500'
            }`}
          >
            {item.icon}
            <span className="text-[10px] mt-1 font-bold">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default Navbar;

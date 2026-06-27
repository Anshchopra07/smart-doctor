import React from 'react';
import { Home, FileText, ShoppingBag, MessageSquare, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Screen } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const { currentScreen, setScreen, logout } = useApp();

  const navItems: { screen: Screen; label: string; icon: React.ReactNode }[] = [
    { screen: 'dashboard', label: 'Home', icon: <Home size={20} /> },
    { screen: 'records', label: 'Records', icon: <FileText size={20} /> },
    { screen: 'pharmacy', label: 'Pharmacy', icon: <ShoppingBag size={20} /> },
    { screen: 'chat', label: 'AI Chat', icon: <MessageSquare size={20} /> },
  ];

  return (
    <div className="bottom-nav">
      {navItems.map(item => (
        <button
          key={item.screen}
          className={`nav-item ${currentScreen === item.screen ? 'active' : ''}`}
          onClick={() => setScreen(item.screen)}
        >
          {item.icon}
          <span>{item.label}</span>
        </button>
      ))}
      <button className="nav-item" onClick={logout} style={{ color: '#ef4444' }}>
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </div>
  );
};
export default Navbar;

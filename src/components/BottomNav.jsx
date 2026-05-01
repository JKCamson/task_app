import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, CheckSquare, Calendar, MessageSquare, Activity } from 'lucide-react';
import '../styles/BottomNav.css';

const BottomNav = () => {
  const navItems = [
    { path: '/', icon: <Home size={24} />, label: 'Home' },
    { path: '/tasks', icon: <CheckSquare size={24} />, label: 'Tasks' },
    { path: '/calendar', icon: <Calendar size={24} />, label: 'Calendar' },
    { path: '/chat', icon: <MessageSquare size={24} />, label: 'Chat' },
    { path: '/screentime', icon: <Activity size={24} />, label: 'Activity' },
  ];

  return (
    <nav className="bottom-nav glass-panel">
      {navItems.map((item) => (
        <NavLink 
          key={item.path} 
          to={item.path}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <div className="nav-icon-wrapper">
            {item.icon}
          </div>
          <span className="nav-label">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;

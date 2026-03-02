import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiFileText, 
  FiPlusCircle, 
  FiBarChart2,
  FiSearch,
  FiStar
} from 'react-icons/fi';
import './Sidebar.css';

const Sidebar = () => {
  const menuItems = [
    { path: '/dashboard', icon: <FiHome />, label: 'Dashboard' },
    { path: '/explore', icon: <FiSearch />, label: 'Explorează Spy' },
    { path: '/saved', icon: <FiStar />, label: 'Salvate' },
    { path: '/ads', icon: <FiFileText />, label: 'Reclamele Mele' },
    { path: '/ads/create', icon: <FiPlusCircle />, label: 'Adaugă Reclamă' },
    { path: '/analytics', icon: <FiBarChart2 />, label: 'Analytics' }
  ];

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `sidebar-item ${isActive ? 'active' : ''}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

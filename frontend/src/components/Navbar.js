import React from 'react';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiLogOut } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>Ads Tracker</h1>
      </div>
      
      <div className="navbar-user">
        <div className="user-info">
          <FiUser />
          <span>{user?.username || 'User'}</span>
        </div>
        <button className="btn-logout" onClick={logout} title="Logout">
          <FiLogOut />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

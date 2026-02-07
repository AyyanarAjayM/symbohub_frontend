import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { FaHome, FaUniversity, FaUserShield, FaSignOutAlt } from 'react-icons/fa';

const Header = () => {
  const { state, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-left">
        <Link to="/" className="logo">
          symbo<span className="accent">HUB</span>
        </Link>
      </div>
      
      <div className="header-right">
        <Link to="/" className="header-btn">
          <FaHome /> Home
        </Link>
        
        {state.userType === 'college' || state.userType === 'department' ? (
          <>
            <span className="user-info">
              {state.currentUser?.name || state.currentUser?.email}
            </span>
            <button onClick={handleLogout} className="header-btn logout-btn">
              <FaSignOutAlt /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/college-login" className="header-btn">
              <FaUniversity /> College
            </Link>
            <Link to="/admin-login" className="header-btn">
              <FaUserShield /> Admin
            </Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
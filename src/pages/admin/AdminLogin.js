import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BackButton from '../../components/BackButton';
import { FaUserShield, FaLock, FaSpinner } from 'react-icons/fa';
import Alert from '../../components/Alert';
const AdminLogin = () => {
  const navigate = useNavigate();
  const { state, adminLogin } = useApp(); 
  
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!credentials.username.trim()) newErrors.username = 'Username is required';
    if (!credentials.password) newErrors.password = 'Password is required';
    
    return newErrors;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    try {
      await adminLogin(credentials.username, credentials.password);
      navigate('/admin-dashboard');
    } catch (error) {
      // Error is already handled in context
      console.error('Admin login failed:', error);
    }
  };

  return (
    <div className="page">
      <BackButton to="/" />
      
      <div className="login-container admin-login">
        <div className="login-header">
          <div className="login-icon admin">
            <FaUserShield />
          </div>
          <h1>Admin Login</h1>
          <p className="login-subtitle">
            Secure access to platform administration
          </p>
        </div>
        
        {state.error && <Alert type="error" message={state.error} />}
        
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="adminUsername">Username</label>
            <input
              id="adminUsername"
              type="text"
              value={credentials.username}
              onChange={(e) => {
                setCredentials({...credentials, username: e.target.value});
                setErrors({...errors, username: ''});
              }}
              placeholder="Enter admin username"
              className={errors.username ? 'error' : ''}
              disabled={state.loading}
            />
            {errors.username && <span className="error-message">{errors.username}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="adminPassword">Password</label>
            <input
              id="adminPassword"
              type="password"
              value={credentials.password}
              onChange={(e) => {
                setCredentials({...credentials, password: e.target.value});
                setErrors({...errors, password: ''});
              }}
              placeholder="Enter admin password"
              className={errors.password ? 'error' : ''}
              disabled={state.loading}
            />
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>
          
          <button 
            type="submit" 
            className="main-btn full-width admin"
            disabled={state.loading}
          >
            {state.loading ? (
              <>
                <FaSpinner className="spinner" /> Verifying...
              </>
            ) : (
              <>
                <FaLock /> Login as Admin
              </>
            )}
          </button>
        </form>
        
        <div className="login-footer">
          <p className="note security-note">
            <strong>⚠️ Security Notice:</strong> This area is restricted to authorized personnel only.
            Unauthorized access is prohibited.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
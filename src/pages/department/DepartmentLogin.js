import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BackButton from '../../components/BackButton';
import { FaLock, FaBuilding, FaSpinner } from 'react-icons/fa';
import Alert from '../../components/Alert';

const DepartmentLogin = () => {
  const navigate = useNavigate();
  const { state, loginDepartment } = useApp();
  
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!credentials.email.trim()) newErrors.email = 'Email is required';
    if (!credentials.email.includes('@')) newErrors.email = 'Enter valid email';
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
      await loginDepartment(credentials.email, credentials.password);
      navigate('/department-dashboard');
    } catch (error) {
      // Error is already handled in context
      console.error('Login failed:', error);
    }
  };

  return (
    <div className="page">
      <BackButton to="/college-dashboard" />
      
      <div className="login-container">
        <div className="login-header">
          <div className="login-icon">
            <FaBuilding />
          </div>
          <h1>Department Login</h1>
          <p className="login-subtitle">
            Access your department dashboard to manage brochures
          </p>
        </div>
        
        {state.error && <Alert type="error" message={state.error} />}
        
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="deptEmail">Department Email</label>
            <input
              id="deptEmail"
              type="email"
              value={credentials.email}
              onChange={(e) => {
                setCredentials({...credentials, email: e.target.value});
                setErrors({...errors, email: ''});
              }}
              placeholder="department@college.edu"
              className={errors.email ? 'error' : ''}
              disabled={state.loading}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="deptPassword">Password</label>
            <input
              id="deptPassword"
              type="password"
              value={credentials.password}
              onChange={(e) => {
                setCredentials({...credentials, password: e.target.value});
                setErrors({...errors, password: ''});
              }}
              placeholder="Enter department password"
              className={errors.password ? 'error' : ''}
              disabled={state.loading}
            />
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>
          
          <button 
            type="submit" 
            className="main-btn full-width"
            disabled={state.loading}
          >
            {state.loading ? (
              <>
                <FaSpinner className="spinner" /> Logging in...
              </>
            ) : (
              <>
                <FaLock /> Login to Department Dashboard
              </>
            )}
          </button>
        </form>
        
        <div className="login-footer">
          <p className="note">
            <strong>Note:</strong> Only registered departments can login.
            Contact your college admin if you don't have credentials.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DepartmentLogin;
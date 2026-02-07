import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BackButton from '../../components/BackButton';
import { FaLock, FaUniversity, FaSpinner } from 'react-icons/fa';
import Alert from '../../components/Alert';

const CollegeLogin = () => {
  const navigate = useNavigate();
  const { state, loginCollege } = useApp();
  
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
      await loginCollege(credentials.email, credentials.password);
      navigate('/college-dashboard');
    } catch (error) {
      // Error is already handled in context
      console.error('Login failed:', error);
    }
  };

  return (
    <div className="page">
      <BackButton to="/" />
      
      <div className="login-container">
        <div className="login-header">
          <div className="login-icon">
            <FaUniversity />
          </div>
          <h1>College Login</h1>
          <p className="login-subtitle">
            Access your college dashboard (Approved colleges only)
          </p>
        </div>
        
        {state.error && <Alert type="error" message={state.error} />}
        
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="email">College Email</label>
            <input
              id="email"
              type="email"
              value={credentials.email}
              onChange={(e) => {
                setCredentials({...credentials, email: e.target.value});
                setErrors({...errors, email: ''});
              }}
              placeholder="admin@college.edu"
              className={errors.email ? 'error' : ''}
              disabled={state.loading}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={credentials.password}
              onChange={(e) => {
                setCredentials({...credentials, password: e.target.value});
                setErrors({...errors, password: ''});
              }}
              placeholder="Enter your password"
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
                <FaLock /> Login to Dashboard
              </>
            )}
          </button>
        </form>
        
        <div className="login-footer">
          <p>
            Not registered yet?{' '}
            <a href="/college-register" className="link">
              Register your college
            </a>
          </p>
          <p className="note">
            <strong>Note:</strong> Only admin-approved colleges can login.
            Pending registrations cannot access the dashboard.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CollegeLogin;
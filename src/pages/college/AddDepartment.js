import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BackButton from '../../components/BackButton';
import { FaSpinner } from 'react-icons/fa';
import Alert from '../../components/Alert';

const AddDepartment = () => {
  const navigate = useNavigate();
  const { state, createDepartment } = useApp();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Department name is required';
    
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.email.includes('@')) newErrors.email = 'Enter valid email';
    
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password.length < 6) {
      newErrors.password = 'Minimum 6 characters';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    try {
      const departmentData = {
        name: formData.name,
        email: formData.email,
        password: formData.password
      };
      
      await createDepartment(departmentData);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
      });
      setErrors({});
      
      navigate('/dept-success');
      
    } catch (error) {
      setSubmitError(error.response?.data?.message || 'Failed to add department. Please try again.');
    }
  };

  return (
    <div className="page">
      <BackButton to="/college-dashboard" />
      
      <div className="form-container">
        <h1>Add New Department</h1>
        <p className="form-description">
          Create a new department under your college
        </p>
        
        {(state.error || submitError) && <Alert type="error" message={state.error || submitError} />}
        
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="deptName">Department Name *</label>
            <input
              id="deptName"
              type="text"
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                setErrors({ ...errors, name: '' });
              }}
              placeholder="e.g., Computer Science"
              className={errors.name ? 'error' : ''}
              disabled={state.loading}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="deptEmail">Department Email *</label>
            <input
              id="deptEmail"
              type="email"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                setErrors({ ...errors, email: '' });
              }}
              placeholder="department@college.edu"
              className={errors.email ? 'error' : ''}
              disabled={state.loading}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
            <small className="form-hint">Must be unique across all colleges</small>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="deptPassword">Password *</label>
              <input
                id="deptPassword"
                type="password"
                value={formData.password}
                onChange={(e) => {
                  setFormData({ ...formData, password: e.target.value });
                  setErrors({ ...errors, password: '' });
                }}
                placeholder="Set department password"
                className={errors.password ? 'error' : ''}
                disabled={state.loading}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="deptConfirmPassword">Confirm Password *</label>
              <input
                id="deptConfirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => {
                  setFormData({ ...formData, confirmPassword: e.target.value });
                  setErrors({ ...errors, confirmPassword: '' });
                }}
                placeholder="Re-enter password"
                className={errors.confirmPassword ? 'error' : ''}
                disabled={state.loading}
              />
              {errors.confirmPassword && (
                <span className="error-message">{errors.confirmPassword}</span>
              )}
            </div>
          </div>
          
          <div className="form-note">
            <h4>⚠️ Important Information:</h4>
            <ul>
              <li>Department email must be unique across all colleges</li>
              <li>Department will have its own login credentials</li>
              <li>Department can upload brochures and send emails</li>
              <li>Department is immediately active after creation</li>
            </ul>
          </div>
          
          <div className="form-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate('/college-dashboard')}
              disabled={state.loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="main-btn"
              disabled={state.loading}
            >
              {state.loading ? (
                <>
                  <FaSpinner className="spinner" /> Adding...
                </>
              ) : (
                'Add Department'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDepartment;
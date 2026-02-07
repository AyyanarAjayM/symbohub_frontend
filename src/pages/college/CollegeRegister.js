import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BackButton from '../../components/BackButton';

const CollegeRegister = () => {
  const navigate = useNavigate();
  const { registerCollege } = useApp();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    address: '',
  });
  
  const [staffIdFile, setStaffIdFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'College name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!staffIdFile) newErrors.staffId = 'Staff ID card is mandatory';
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    
    const collegeData = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      address: formData.address,
      staffIdFile: staffIdFile,
    };

    try {
      await registerCollege(collegeData);
      navigate('/college-success');
    } catch (error) {
      setApiError(error.message || 'Registration failed. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file type (accept PDF only)
      if (file.type === 'application/pdf') {
        setStaffIdFile(file);
        setErrors({ ...errors, staffId: '' });
      } else {
        setErrors({ ...errors, staffId: 'Please upload a PDF file' });
      }
    }
  };

  return (
    <div className="page">
      <BackButton to="/" />
      
      <div className="form-container">
        <h1>College Registration</h1>
        <p className="form-description">
          Register your college securely. Staff ID verification is mandatory.
        </p>
        
        {apiError && (
          <div className="alert alert-error">
            {apiError}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="name">College Name *</label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                setErrors({ ...errors, name: '' });
              }}
              placeholder="Enter college name"
              className={errors.name ? 'error' : ''}
              disabled={loading}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Official Email *</label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                setErrors({ ...errors, email: '' });
              }}
              placeholder="college@domain.edu"
              className={errors.email ? 'error' : ''}
              disabled={loading}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="password">Password *</label>
              <input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => {
                  setFormData({ ...formData, password: e.target.value });
                  setErrors({ ...errors, password: '' });
                }}
                placeholder="Minimum 6 characters"
                className={errors.password ? 'error' : ''}
                disabled={loading}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password *</label>
              <input
                id="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => {
                  setFormData({ ...formData, confirmPassword: e.target.value });
                  setErrors({ ...errors, confirmPassword: '' });
                }}
                placeholder="Re-enter password"
                className={errors.confirmPassword ? 'error' : ''}
                disabled={loading}
              />
              {errors.confirmPassword && (
                <span className="error-message">{errors.confirmPassword}</span>
              )}
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="address">College Address *</label>
            <textarea
              id="address"
              value={formData.address}
              onChange={(e) => {
                setFormData({ ...formData, address: e.target.value });
                setErrors({ ...errors, address: '' });
              }}
              placeholder="Full college address"
              rows="3"
              className={errors.address ? 'error' : ''}
              disabled={loading}
            />
            {errors.address && <span className="error-message">{errors.address}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="staffId">Staff ID Card *</label>
            <div className="file-upload">
              <input
                id="staffId"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="file-input"
                disabled={loading}
              />
              <label htmlFor="staffId" className="file-label">
                {staffIdFile ? staffIdFile.name : 'Upload Staff ID (PDF only)'}
              </label>
              {errors.staffId && <span className="error-message">{errors.staffId}</span>}
              <p className="file-hint">PDF format only. Max size: 5MB</p>
            </div>
          </div>
          
          <button
            type="submit"
            className="main-btn full-width"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit Registration'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CollegeRegister;
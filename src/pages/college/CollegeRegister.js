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
    area: '',
    district: '',
    state: '',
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
    if (!formData.area.trim()) newErrors.area = 'Area is required';
    if (!formData.district.trim()) newErrors.district = 'District is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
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
      address: `${formData.area}, ${formData.district}, ${formData.state}`,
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
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="area">Area *</label>
              <input
                id="area"
                type="text"
                value={formData.area}
                onChange={(e) => {
                  setFormData({ ...formData, area: e.target.value });
                  setErrors({ ...errors, area: '' });
                }}
                placeholder="City/Area"
                className={errors.area ? 'error' : ''}
                disabled={loading}
              />
              {errors.area && <span className="error-message">{errors.area}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="district">District *</label>
              <input
                id="district"
                type="text"
                value={formData.district}
                onChange={(e) => {
                  setFormData({ ...formData, district: e.target.value });
                  setErrors({ ...errors, district: '' });
                }}
                placeholder="District"
                className={errors.district ? 'error' : ''}
                disabled={loading}
              />
              {errors.district && <span className="error-message">{errors.district}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="state">State *</label>
              <input
                id="state"
                type="text"
                value={formData.state}
                onChange={(e) => {
                  setFormData({ ...formData, state: e.target.value });
                  setErrors({ ...errors, state: '' });
                }}
                placeholder="State"
                className={errors.state ? 'error' : ''}
                disabled={loading}
              />
              {errors.state && <span className="error-message">{errors.state}</span>}
            </div>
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
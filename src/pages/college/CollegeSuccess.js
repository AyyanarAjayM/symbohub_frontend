import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaClock, FaEnvelope } from 'react-icons/fa';

const CollegeSuccess = () => {
  return (
    <div className="page">
      <div className="success-container">
        <div className="success-icon">
          <FaCheckCircle />
        </div>
        
        <h1>Registration Successful!</h1>
        <p className="success-message">
          Your college registration has been submitted for admin verification.
        </p>
        
        <div className="status-card">
          <div className="status-icon">
            <FaClock />
          </div>
          <div className="status-content">
            <h3>Current Status: PENDING APPROVAL</h3>
            <p>Your registration is under review by the admin team.</p>
          </div>
        </div>
        
        <div className="next-steps">
          <h3>What happens next?</h3>
          <div className="steps">
            <div className="step">
              <div className="step-icon">1</div>
              <div className="step-details">
                <h4>Admin Verification</h4>
                <p>Admin will verify your staff ID and details</p>
              </div>
            </div>
            <div className="step">
              <div className="step-icon">2</div>
              <div className="step-details">
                <h4>Approval Decision</h4>
                <p>You'll receive email notification of approval/rejection</p>
              </div>
            </div>
            <div className="step">
              <div className="step-icon">3</div>
              <div className="step-details">
                <h4>Login Access</h4>
                <p>Once approved, use your credentials to login</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="info-notice">
          <FaEnvelope />
          <p>We'll send verification updates to your registered email address.</p>
        </div>
        
        <div className="action-buttons">
          <Link to="/" className="main-btn">
            Back to Home
          </Link>
          <Link to="/college-login" className="btn-secondary">
            College Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CollegeSuccess;
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaEnvelope } from 'react-icons/fa';

const BrochureSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="success-container">
        <div className="success-icon">
          <FaCheckCircle />
        </div>
        
        <h1>Brochure Uploaded Successfully!</h1>
        <p className="success-message">
          Your brochure has been uploaded and emails are being sent to the selected departments.
        </p>
        
        <div className="status-card">
          <div className="status-icon">
            <FaEnvelope />
          </div>
          <div className="status-content">
            <h3>Emails in Progress</h3>
            <p>Email distribution is being processed. You can track the status in Email History.</p>
          </div>
        </div>
        
        <div className="action-buttons">
          <button className="main-btn" onClick={() => navigate('/department-dashboard')}>
            Back to Dashboard
          </button>
          <button 
            className="btn-secondary"
            onClick={() => navigate('/email-history')}
          >
            View Email History
          </button>
        </div>
      </div>
    </div>
  );
};

export default BrochureSuccess;
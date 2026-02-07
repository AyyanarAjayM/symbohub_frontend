import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';

const DeptSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="success-container">
        <div className="success-icon">
          <FaCheckCircle />
        </div>
        <h2>Department Added Successfully</h2>
        <p>The department has been created and is now active.</p>
        <button className="main-btn" onClick={() => navigate('/college-dashboard')}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default DeptSuccess;
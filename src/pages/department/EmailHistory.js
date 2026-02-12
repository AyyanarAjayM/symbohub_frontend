import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BackButton from '../../components/BackButton';
import Alert from '../../components/Alert';
import { FaEnvelope, FaCheckCircle, FaClock, FaPaperPlane, FaSpinner } from 'react-icons/fa';

const EmailHistory = () => {
  const navigate = useNavigate();
  const { state, getEmailHistory } = useApp();
  
  const [emailHistory, setEmailHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (state.userType !== 'department') {
      navigate('/department-login');
      return;
    }
    loadEmailHistory();
  }, [state.userType]);

  const loadEmailHistory = async () => {
    try {
      setLoading(true);
      setError('');
      
      const historyData = await getEmailHistory();
      setEmailHistory(historyData);
      
    } catch (error) {
      setError(error.message || 'Failed to load email history');
      console.error('Error loading email history:', error);
    } finally {
      setLoading(false);
    }
  };

const getStatusIcon = (status) => {
  switch (status) {
    case 'SENT':
      return <FaCheckCircle className="delivered" />; // received successfully
    case 'DELIVERED':
      return <FaCheckCircle className="delivered" />;
    case 'READ':
      return <FaCheckCircle className="read" />;
    default:
      return <FaClock className="pending" />;
  }
};


  if (loading) {
    return (
      <div className="page">
        <BackButton to="/department-dashboard" />
        <div className="loading-state">
          <FaSpinner className="spinner" />
          <p>Loading email history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <BackButton to="/department-dashboard" />
      
      <div className="section-header">
        <h1>Email History</h1>
        <p className="section-description">
          Track all email communications sent and received by your department
        </p>
      </div>
      
      {(state.error || error) && <Alert type="error" message={state.error || error} />}
      
      {emailHistory.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <FaEnvelope />
          </div>
          <h3>No Email History</h3>
          <p>No emails have been sent or received yet.</p>
          <button 
            onClick={() => navigate('/upload-brochure')}
            className="main-btn"
          >
            Upload Your First Brochure
          </button>
        </div>
      ) : (
        <>
          <div className="stats-summary">
            <div className="stat-summary">
              <span className="stat-label">Total Emails:</span>
              <span className="stat-value">{emailHistory.length}</span>
            </div>
            <div className="stat-summary">
              <span className="stat-label">Sent:</span>
              <span className="stat-value">
                {emailHistory.filter(e => e.status === 'SENT').length}
              </span>
            </div>
            <div className="stat-summary">
              <span className="stat-label">Delivered:</span>
              <span className="stat-value">
                {emailHistory.filter(e => e.status === 'DELIVERED').length}
              </span>
            </div>
          </div>
          
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Brochure</th>
                <th>Receiver</th>
                <th>Sent Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {emailHistory.map((email, index) => (
                <tr key={email.id}>
                  <td>{index + 1}</td>
                  <td>
                    <strong>{email.brochureTitle}</strong>
                  </td>
                  <td>{email.receiverEmail}</td>
                  <td>
                    {email.sentDate}
                    <br />
                    <small>{email.sentTime}</small>
                  </td>
                  <td>
                    <span className={`status-badge ${email.status.toLowerCase()}`}>
                      {getStatusIcon(email.status)}
                     {email.status === 'SENT'
  ? 'Received'
  : email.status.charAt(0).toUpperCase() + email.status.slice(1).toLowerCase()}

                    </span>
                  </td>
                  <td>
                   <button
  className="btn-secondary"
  onClick={() => {
    if (email.brochurePath) {
      window.open(email.brochurePath, '_blank');
    } else {
      alert("Brochure file not available");
    }
  }}
>
  View Details
</button>

                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="table-footer">
            <p>
              Showing {emailHistory.length} email(s)
            </p>
            <button 
              onClick={() => navigate('/upload-brochure')}
              className="btn-secondary"
            >
              Send New Email
            </button>
          </div>
          
          <div className="info-box">
            <h3>📧 Email Status Guide</h3>
            <div className="status-guide">
              <div className="status-item">
                <FaPaperPlane className="sent" />
                <div className="status-info">
                  <strong>Sent</strong>
                  <p>Email successfully sent from your department</p>
                </div>
              </div>
              <div className="status-item">
                <FaCheckCircle className="delivered" />
                <div className="status-info">
                  <strong>Delivered</strong>
                  <p>Email delivered to recipient's server</p>
                </div>
              </div>
              <div className="status-item">
                <FaCheckCircle className="read" />
                <div className="status-info">
                  <strong>Read</strong>
                  <p>Recipient opened the email</p>
                </div>
              </div>
              <div className="status-item">
                <FaClock className="pending" />
                <div className="status-info">
                  <strong>Pending</strong>
                  <p>Email scheduled but not sent yet</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default EmailHistory;
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BackButton from '../../components/BackButton';
import Alert from '../../components/Alert';
import { FaEye, FaCheck, FaTimes, FaFilePdf, FaSpinner } from 'react-icons/fa';

const AdminPending = () => {
  const navigate = useNavigate();
  const { state, getAdminPendingColleges, approveCollege, rejectCollege } = useApp();
  
  const [pendingColleges, setPendingColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    if (state.userType !== 'admin') {
      navigate('/admin-login');
      return;
    }
    loadPendingColleges();
  }, [state.userType]);

  const loadPendingColleges = async () => {
    try {
      setLoading(true);
      setError('');
      
      const colleges = await getAdminPendingColleges();
      setPendingColleges(colleges);
      
    } catch (error) {
      setError(error.message || 'Failed to load pending colleges');
      console.error('Error loading pending colleges:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (collegeId, collegeName) => {
    
  //  if(!window.confirm(`Approve "${collegeName}" registration?`)) {
   //   return;
   // }
    
    try {
      setActionLoading(collegeId);
      await approveCollege(collegeId);
      
      // Refresh the list
      await loadPendingColleges();
      
    } catch (error) {
      setError(error.message || 'Failed to approve college');
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (collegeId, collegeName) => {
    if(!window.confirm(`Reject "${collegeName}" registration?`)) {
      return;
    }
    
    try {
      setActionLoading(collegeId);
      await rejectCollege(collegeId);
      
      // Refresh the list
      await loadPendingColleges();
      
    } catch (error) {
      setError(error.message || 'Failed to reject college');
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="page">
        <BackButton to="/admin-dashboard" />
        <div className="loading-state">
          <FaSpinner className="spinner" />
          <p>Loading pending registrations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <BackButton to="/admin-dashboard" />
      
      <div className="section-header">
        <h1>Pending College Registrations</h1>
        <p className="section-description">
          Review and verify new college registrations. Check staff IDs carefully.
        </p>
      </div>
      
      {(state.error || error) && <Alert type="error" message={state.error || error} />}
      
      {pendingColleges.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <FaCheck />
          </div>
          <h3>No Pending Registrations</h3>
          <p>All college registrations have been processed.</p>
          <button 
            onClick={() => navigate('/admin-dashboard')}
            className="main-btn"
          >
            Back to Dashboard
          </button>
        </div>
      ) : (
        <>
          <div className="stats-summary">
            <div className="stat-summary">
              <span className="stat-label">Pending Reviews:</span>
              <span className="stat-value warning">{pendingColleges.length}</span>
            </div>
            <div className="stat-summary">
              <span className="stat-label">Require Attention:</span>
              <span className="stat-value">{pendingColleges.length}</span>
            </div>
          </div>
          
          <div className="verification-process">
            <h3>📋 Verification Checklist</h3>
            <div className="checklist">
              <div className="checklist-item">
                <input type="checkbox" id="check1" />
                <label htmlFor="check1">Verify staff ID authenticity</label>
              </div>
              <div className="checklist-item">
                <input type="checkbox" id="check2" />
                <label htmlFor="check2">Check college email domain</label>
              </div>
              <div className="checklist-item">
                <input type="checkbox" id="check3" />
                <label htmlFor="check3">Validate address and contact info</label>
              </div>
              <div className="checklist-item">
                <input type="checkbox" id="check4" />
                <label htmlFor="check4">Review registration completeness</label>
              </div>
            </div>
          </div>
          
          <table className="data-table admin-table">
            <thead>
              <tr>
                <th>College Name</th>
                <th>Email</th>
                <th>Address</th>
                <th>Registration Date</th>
                <th>Staff ID</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingColleges.map(college => (
                <tr key={college.id}>
                  <td>
                    <strong>{college.name}</strong>
                  </td>
                  <td>{college.email}</td>
                  <td>{college.address}</td>
                  <td>{college.registrationDate}</td>
                
  <td>
  {college.staffIdPath ? (
    <button
      className="btn-icon"
      onClick={() => {
        const baseUrl = 'http://localhost:8080';
        const normalizedPath = college.staffIdPath
          .replace(/\\/g, '/')
          .replace(/^\/+/, '')     // remove leading /
          .replace(/^uploads\//, ''); // avoid double uploads

        const url = `${baseUrl}/uploads/${normalizedPath}`;
        window.open(url, '_blank', 'noopener,noreferrer');
      }}
      title="View Staff ID"
    >
      <FaFilePdf /> View
    </button>
  ) : (
    <span className="text-muted">Not uploaded</span>
  )}
</td>



                  <td>
                    <div className="action-buttons admin">
                      <button 
                        className="btn-icon success"
                        onClick={() => handleApprove(college.id, college.name)}
                        title="Approve College"
                        disabled={actionLoading === college.id}
                      >
                        {actionLoading === college.id ? (
                          <FaSpinner className="spinner" />
                        ) : (
                          <>
                            <FaCheck /> Approve
                          </>
                        )}
                      </button>
                      <button 
                        className="btn-icon danger"
                        onClick={() => handleReject(college.id, college.name)}
                        title="Reject College"
                        disabled={actionLoading === college.id}
                      >
                        {actionLoading === college.id ? (
                          <FaSpinner className="spinner" />
                        ) : (
                          <>
                            <FaTimes /> Reject
                          </>
                        )}
                      </button>
                      <button 
                        className="btn-icon"
                        title="View Details"
                        onClick={() => {
                          alert(`College Details:\n\nName: ${college.name}\nEmail: ${college.email}\nAddress: ${college.address}\nRegistration Date: ${college.registrationDate}`);
                        }}
                      >
                        <FaEye /> Details
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="table-footer admin">
            <div className="decision-guidelines">
              <h4>Decision Guidelines:</h4>
              <div className="guidelines">
                <div className="guideline approve">
                  <strong>Approve if:</strong>
                  <ul>
                    <li>Staff ID is valid and authentic</li>
                    <li>Email domain matches college</li>
                    <li>All information is complete</li>
                  </ul>
                </div>
                <div className="guideline reject">
                  <strong>Reject if:</strong>
                  <ul>
                    <li>Staff ID is fake or invalid</li>
                    <li>Suspicious or incomplete information</li>
                    <li>Email doesn't match college domain</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminPending;
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BackButton from '../../components/BackButton';
import Alert from '../../components/Alert';
import { FaTrash, FaEye, FaBuilding, FaUsers, FaSpinner } from 'react-icons/fa';

const AdminApproved = () => {
  const navigate = useNavigate();
  const { state, getAdminApprovedColleges, deleteCollegeAdmin, deleteDepartmentAdmin } = useApp();
  
  const [approvedColleges, setApprovedColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState({ college: null, department: null });

  useEffect(() => {
    if (state.userType !== 'admin') {
      navigate('/admin-login');
      return;
    }
    loadApprovedColleges();
  }, [state.userType]);

  const loadApprovedColleges = async () => {
    try {
      setLoading(true);
      setError('');
      
      const colleges = await getAdminApprovedColleges();
      setApprovedColleges(colleges);
      
    } catch (error) {
      setError(error.message || 'Failed to load approved colleges');
      console.error('Error loading approved colleges:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCollege = async (collegeId, collegeName) => {
    if (!window.confirm(`Delete "${collegeName}"? This will remove all departments and brochures.`)) {
      return;
    }
    
    try {
      setActionLoading({ ...actionLoading, college: collegeId });
      await deleteCollegeAdmin(collegeId);
      
      // Refresh the list
      await loadApprovedColleges();
      
    } catch (error) {
      setError(error.message || 'Failed to delete college');
    } finally {
      setActionLoading({ ...actionLoading, college: null });
    }
  };

  const handleRemoveDepartment = async (collegeId, deptId, deptName) => {
    if (!window.confirm(`Remove department "${deptName}"?`)) {
      return;
    }
    
    try {
      setActionLoading({ ...actionLoading, department: deptId });
      await deleteDepartmentAdmin(deptId);
      
      // Refresh the list
      await loadApprovedColleges();
      
    } catch (error) {
      setError(error.message || 'Failed to remove department');
    } finally {
      setActionLoading({ ...actionLoading, department: null });
    }
  };

  if (loading) {
    return (
      <div className="page">
        <BackButton to="/admin-dashboard" />
        <div className="loading-state">
          <FaSpinner className="spinner" />
          <p>Loading approved colleges...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <BackButton to="/admin-dashboard" />
      
      <div className="section-header">
        <h1>Approved Colleges</h1>
        <p className="section-description">
          Manage approved colleges and their departments
        </p>
      </div>
      
      {(state.error || error) && <Alert type="error" message={state.error || error} />}
      
      {approvedColleges.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <FaBuilding />
          </div>
          <h3>No Approved Colleges</h3>
          <p>No colleges have been approved yet.</p>
          <button 
            onClick={() => navigate('/admin-pending')}
            className="main-btn"
          >
            Check Pending Registrations
          </button>
        </div>
      ) : (
        <>
          <div className="stats-summary">
            <div className="stat-summary">
              <span className="stat-label">Total Colleges:</span>
              <span className="stat-value success">{approvedColleges.length}</span>
            </div>
            <div className="stat-summary">
              <span className="stat-label">Total Departments:</span>
              <span className="stat-value">
                {approvedColleges.reduce((sum, college) => sum + (college.departmentCount || 0), 0)}
              </span>
            </div>
          </div>
          
          <div className="college-list">
            {approvedColleges.map(college => (
              <div key={college.id} className="college-card">
                <div className="college-header">
                  <div className="college-info">
                    <h3>{college.name}</h3>
                    <p className="college-details">
                      <strong>Email:</strong> {college.email} | 
                      <strong>Address:</strong> {college.address}
                    </p>
                    <p className="college-stats">
                      <span className="stat-badge">
                        <FaBuilding /> {college.departmentCount || 0} Departments
                      </span>
                      <span className="stat-badge">
                        <FaUsers /> {college.brochureCount || 0} Brochures
                      </span>
                    </p>
                  </div>
                  <div className="college-actions">
                    <button 
                      className="btn-secondary"
                      onClick={() => {
                        navigate(`/college/${college.id}`);
                      }}
                    >
                      <FaEye /> View Public Page
                    </button>
                    <button 
                      className="btn-danger"
                      onClick={() => handleDeleteCollege(college.id, college.name)}
                      disabled={actionLoading.college === college.id}
                    >
                      {actionLoading.college === college.id ? (
                        <FaSpinner className="spinner" />
                      ) : (
                        <>
                          <FaTrash /> Remove College
                        </>
                      )}
                    </button>
                  </div>
                </div>
                
                {/* Departments List - Show if college has departments */}
                {college.departments && college.departments.length > 0 && (
                  <div className="departments-section">
                    <h4>Departments</h4>
                    <table className="dept-table">
                      <thead>
                        <tr>
                          <th>Department Name</th>
                          <th>Email</th>
                          <th>Brochures</th>
                          <th>Emails Sent</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {college.departments.map(dept => (
                          <tr key={dept.id}>
                            <td>{dept.name}</td>
                            <td>{dept.email}</td>
                            <td>{dept.brochureCount || 0}</td>
                            <td>{dept.emailCount || 0}</td>
                            <td>
                              <button 
                                className="btn-icon danger small"
                                onClick={() => handleRemoveDepartment(college.id, dept.id, dept.name)}
                                title="Remove Department"
                                disabled={actionLoading.department === dept.id}
                              >
                                {actionLoading.department === dept.id ? (
                                  <FaSpinner className="spinner" />
                                ) : (
                                  <FaTrash />
                                )}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="admin-notes">
            <h3>⚠️ Admin Notes</h3>
            <div className="notes-content">
              <div className="note-item">
                <h4>Removing a College:</h4>
                <ul>
                  <li>Completely removes the college and all its data</li>
                  <li>All departments and brochures will be deleted</li>
                  <li>Public users will no longer see this college</li>
                  <li>This action cannot be undone</li>
                </ul>
              </div>
              <div className="note-item">
                <h4>Removing a Department:</h4>
                <ul>
                  <li>Only removes the specific department</li>
                  <li>College and other departments remain unaffected</li>
                  <li>Department brochures become inaccessible</li>
                  <li>Use carefully for fake department removal</li>
                </ul>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminApproved;
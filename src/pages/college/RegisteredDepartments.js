import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BackButton from '../../components/BackButton';
import Alert from '../../components/Alert';
import { FaEye, FaTrash, FaEnvelope, FaSpinner } from 'react-icons/fa';

const RegisteredDepartments = () => {
  const navigate = useNavigate();
  const { state, getMyDepartments, deleteDepartment } = useApp();
  
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(null);

  useEffect(() => {
    if (state.userType !== 'college') {
      navigate('/college-login');
      return;
    }
    loadDepartments();
  }, [state.userType]);

  const loadDepartments = async () => {
    try {
      setLoading(true);
      setError('');
      
      const deptsData = await getMyDepartments();
      setDepartments(deptsData);
      
    } catch (error) {
      setError(error.message || 'Failed to load departments');
      console.error('Error loading departments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteDepartment = async (departmentId, departmentName) => {
    if (!window.confirm(`Are you sure you want to remove "${departmentName}"? This action cannot be undone.`)) {
      return;
    }
    
    try {
      setDeleteLoading(departmentId);
      await deleteDepartment(departmentId);
      
      // Refresh departments list
      await loadDepartments();
      
    } catch (error) {
      setError(error.message || 'Failed to delete department');
    } finally {
      setDeleteLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="page">
        <BackButton to="/college-dashboard" />
        <div className="loading-state">
          <FaSpinner className="spinner" />
          <p>Loading departments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <BackButton to="/college-dashboard" />
      
      <div className="section-header">
        <h1>Registered Departments</h1>
        <p className="section-description">
          View all departments under your college
        </p>
      </div>
      
      {(state.error || error) && <Alert type="error" message={state.error || error} />}
      
      {departments.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <FaEnvelope />
          </div>
          <h3>No Departments Found</h3>
          <p>You haven't added any departments yet.</p>
          <button 
            onClick={() => navigate('/add-department')}
            className="main-btn"
          >
            Add First Department
          </button>
        </div>
      ) : (
        <>
          <div className="stats-summary">
            <div className="stat-summary">
              <span className="stat-label">Total Departments:</span>
              <span className="stat-value">{departments.length}</span>
            </div>
            <div className="stat-summary">
              <span className="stat-label">Total Brochures:</span>
              <span className="stat-value">
                {departments.reduce((sum, dept) => sum + (dept.brochureCount || 0), 0)}
              </span>
            </div>
          </div>
          
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Department Name</th>
                <th>Email</th>
                <th>Brochures</th>
                <th>Emails Sent</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dept, index) => (
                <tr key={dept.id}>
                  <td>{index + 1}</td>
                  <td>
                    <strong>{dept.name}</strong>
                  </td>
                  <td>{dept.email}</td>
                  <td>
                    <span className="badge">
                      {dept.brochureCount || 0}
                    </span>
                  </td>
                  <td>
                    <span className="badge">
                      {dept.emailCount || 0}
                    </span>
                  </td>
                  <td>
                    <span className="status-badge active">Active</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-icon"
                        title="View Department"
                        onClick={() => {
                          // Navigate to department view
                          navigate(`/college/${state.user?.collegeId}/department/${dept.id}`);
                        }}
                      >
                        <FaEye />
                      </button>
                      <button 
                        className="btn-icon danger"
                        title="Remove Department"
                        onClick={() => handleDeleteDepartment(dept.id, dept.name)}
                        disabled={deleteLoading === dept.id}
                      >
                        {deleteLoading === dept.id ? (
                          <FaSpinner className="spinner" />
                        ) : (
                          <FaTrash />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="table-footer">
            <p>
              Showing {departments.length} department(s)
            </p>
            <button 
              onClick={() => navigate('/add-department')}
              className="btn-secondary"
            >
              Add Another Department
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default RegisteredDepartments;
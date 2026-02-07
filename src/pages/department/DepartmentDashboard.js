import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BackButton from '../../components/BackButton';
import Card from '../../components/Card';
import Alert from '../../components/Alert';
import { 
  FaUpload, 
  FaEnvelope, 
  FaUserCircle,
  FaChartLine,
  FaSignOutAlt,
  FaSpinner 
} from 'react-icons/fa';

const DepartmentDashboard = () => {
  const navigate = useNavigate();
  const { state, logout, getDepartmentProfile, getMyBrochures, getDepartmentStats } = useApp();
  
  const [department, setDepartment] = useState(null);
  const [brochures, setBrochures] = useState([]);
  const [stats, setStats] = useState({
    brochures: 0,
    emails: 0,
    lastUpload: 'Never'
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (state.userType !== 'department') {
      navigate('/department-login');
      return;
    }
    loadDashboardData();
  }, [state.userType]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Load department profile
      const deptData = await getDepartmentProfile();
      setDepartment(deptData);
      
      // Load brochures
      const brochuresData = await getMyBrochures();
      setBrochures(brochuresData);
      
      // Load stats
      const statsData = await getDepartmentStats();
      setStats({
        brochures: statsData.totalBrochures || 0,
        emails: statsData.totalEmailsSent || 0,
        lastUpload: brochuresData.length > 0 
          ? brochuresData[0].uploadDate 
          : 'Never'
      });
      
    } catch (error) {
      setError(error.message || 'Failed to load dashboard data');
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (loading) {
    return (
      <div className="page">
        <BackButton to="/" />
        <div className="loading-state">
          <FaSpinner className="spinner" />
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <BackButton to="/" />
      
      {error && <Alert type="error" message={error} />}
      {state.error && <Alert type="error" message={state.error} />}
      
      <div className="dashboard-header">
        <div className="dept-info">
          <h1>{department?.name || 'Department'} Dashboard</h1>
          <p className="dept-details">
            <strong>College:</strong> {department?.collegeName || ''} | 
            <strong>Email:</strong> {department?.email || ''}
          </p>
          <div className="status-badge active">Active</div>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          <FaSignOutAlt /> Logout
        </button>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <FaUpload />
          </div>
          <div className="stat-content">
            <h3>{stats.brochures}</h3>
            <p>Brochures Uploaded</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <FaEnvelope />
          </div>
          <div className="stat-content">
            <h3>{stats.emails}</h3>
            <p>Emails Sent</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <FaChartLine />
          </div>
          <div className="stat-content">
            <h3>{stats.lastUpload}</h3>
            <p>Last Upload</p>
          </div>
        </div>
      </div>
      
      <div className="section">
        <h2>Department Management</h2>
        <p>Manage brochures and track communication</p>
        
        <div className="grid">
          <Card
            title="Upload Brochure"
            description="Create and distribute new brochures"
            icon={FaUpload}
            onClick={() => navigate('/upload-brochure')}
            accent
          />
          
          <Card
            title="Email History"
            description="View all sent emails and status"
            icon={FaEnvelope}
            onClick={() => navigate('/email-history')}
          />
          
          <Card
            title="Department Profile"
            description="View and update department info"
            icon={FaUserCircle}
            onClick={() => {
              if (department) {
                navigate(`/college/${department.collegeId}/department/${department.id}`);
              }
            }}
          />
        </div>
      </div>
      
      <div className="recent-activity">
        <h3>Recent Activity</h3>
        {brochures.length === 0 ? (
          <p className="no-activity">No recent activity</p>
        ) : (
          <div className="activity-list">
            {brochures.slice(0, 3).map(brochure => (
              <div key={brochure.id} className="activity-item">
                <div className="activity-icon">
                  <FaUpload />
                </div>
                <div className="activity-content">
                  <p>
                    <strong>{brochure.title}</strong> uploaded
                  </p>
                  <small>{brochure.uploadDate}</small>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DepartmentDashboard;
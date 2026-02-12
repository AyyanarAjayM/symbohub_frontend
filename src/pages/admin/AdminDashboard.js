import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BackButton from '../../components/BackButton';
import Card from '../../components/Card';
import Alert from '../../components/Alert';
import { 
  FaClock, 
  FaCheckCircle, 
  FaBuilding, 
  FaUsers,
  FaChartPie,
  FaSignOutAlt,
  FaSpinner 
} from 'react-icons/fa';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { state, logout, getAdminStats } = useApp();
  
  const [stats, setStats] = useState({
    pending: 0,
    approved: 0,
    departments: 0,
    brochures: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (state.userType !== 'admin') {
      navigate('/admin-login');
      return;
    }
    loadDashboardData();
  }, [state.userType]);

  const loadDashboardData = async () => {
  try {
    setLoading(true);
    setError('');
    
    const statsData = await getAdminStats();

    const s = statsData.stats;   // ⭐ important
console.log(statsData);
    setStats({
      pending: s.pendingColleges || 0,
      approved: s.approvedColleges || 0,   // fixed
      departments: s.totalDepartments || 0,
      brochures: s.totalBrochures || 0
    });
    
  } catch (error) {
    setError(error.message || 'Failed to load dashboard data');
    console.error('Error loading admin dashboard:', error);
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
          <p>Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <BackButton to="/" />
      
      {error && <Alert type="error" message={error} />}
      {state.error && <Alert type="error" message={state.error} />}
      
      <div className="dashboard-header admin">
        <div className="admin-info">
          <h1>Admin Dashboard</h1>
          <p className="admin-role">Platform Administrator</p>
          <div className="admin-badge">Super Admin</div>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          <FaSignOutAlt /> Logout
        </button>
      </div>
      
      <div className="stats-grid admin">
        <div className="stat-card admin">
          <div className="stat-icon">
            <FaClock />
          </div>
          <div className="stat-content">
            <h3>{stats.pending}</h3>
            <p>Pending Colleges</p>
          </div>
        </div>
        <div className="stat-card admin">
          <div className="stat-icon">
            <FaCheckCircle />
          </div>
          <div className="stat-content">
            <h3>{stats.approved}</h3>
            <p>Approved Colleges</p>
          </div>
        </div>
        <div className="stat-card admin">
          <div className="stat-icon">
            <FaBuilding />
          </div>
          <div className="stat-content">
            <h3>{stats.departments}</h3>
            <p>Total Departments</p>
          </div>
        </div>
        <div className="stat-card admin">
          <div className="stat-icon">
            <FaChartPie />
          </div>
          <div className="stat-content">
            <h3>{stats.brochures}</h3>
            <p>Total Brochures</p>
          </div>
        </div>
      </div>
      
      <div className="section">
        <h2>Admin Controls</h2>
        <p className="section-description">
          Manage platform verification and monitoring
        </p>
        
        <div className="grid">
          <Card
            title="Pending Colleges"
            description="Review and verify college registrations"
            icon={FaClock}
            onClick={() => navigate('/admin-pending')}
            accent
          />
          
          <Card
            title="Approved Colleges"
            description="View and manage approved colleges"
            icon={FaCheckCircle}
            onClick={() => navigate('/admin-approved')}
          />
          
          <Card
            title="Platform Analytics"
            description="View platform statistics and reports"
            icon={FaChartPie}
            onClick={() => {
              alert('Analytics dashboard coming soon!');
            }}
          />
          
          <Card
            title="User Management"
            description="Manage admin users and permissions"
            icon={FaUsers}
            onClick={() => {
              alert('User management coming soon!');
            }}
          />
        </div>
      </div>
      
      <div className="admin-actions">
        <h3>Quick Admin Actions</h3>
        <div className="action-buttons">
          <button className="btn-secondary">
            Download All Reports
          </button>
          <button className="btn-secondary">
            System Settings
          </button>
          <button className="btn-secondary">
            Audit Logs
          </button>
        </div>
      </div>
      
      <div className="info-box admin">
        <h3>🔐 Admin Responsibilities</h3>
        <div className="responsibilities">
          <div className="responsibility">
            <div className="res-number">1</div>
            <div className="res-content">
              <h4>Verify Staff ID</h4>
              <p>Authenticate college staff IDs during registration</p>
            </div>
          </div>
          <div className="responsibility">
            <div className="res-number">2</div>
            <div className="res-content">
              <h4>Approve/Reject Colleges</h4>
              <p>Make decisions on college registration requests</p>
            </div>
          </div>
          <div className="responsibility">
            <div className="res-number">3</div>
            <div className="res-content">
              <h4>Remove Fake Departments</h4>
              <p>Monitor and remove unauthorized departments</p>
            </div>
          </div>
          <div className="responsibility">
            <div className="res-number">4</div>
            <div className="res-content">
              <h4>Maintain Clean System</h4>
              <p>Ensure platform integrity and remove violations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
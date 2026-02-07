import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BackButton from '../../components/BackButton';
import Card from '../../components/Card';
import Alert from '../../components/Alert';
import { 
  FaPlus, 
  FaList, 
  FaLock, 
  FaChartBar, 
  FaBuilding,
  FaSignOutAlt,
  FaSpinner 
} from 'react-icons/fa';


const CollegeDashboard = () => {
  const navigate = useNavigate();
  const { state, logout, getCollegeProfile, getMyDepartments } = useApp();
  
  const [college, setCollege] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [stats, setStats] = useState({
    departments: 0,
    brochures: 0,
    emails: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (state.userType !== 'college') {
      navigate('/college-login');
      return;
    }
    loadDashboardData();
  }, [state.userType]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Load college profile
      const collegeData = await getCollegeProfile();
      setCollege(collegeData);
      
      // Load departments
      const deptsData = await getMyDepartments();
      setDepartments(deptsData);
      
      // Calculate stats
      const brochureCount = deptsData.reduce((sum, dept) => sum + (dept.brochureCount || 0), 0);
      const emailCount = deptsData.reduce((sum, dept) => sum + (dept.emailCount || 0), 0);
      
      setStats({
        departments: deptsData.length,
        brochures: brochureCount,
        emails: emailCount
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
        <div className="college-info">
          <h1>{college?.name || 'College'} Dashboard</h1>
          <p className="college-email">{college?.email || ''}</p>
          <div className="status-badge approved">Approved</div>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          <FaSignOutAlt /> Logout
        </button>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <FaBuilding />
          </div>
          <div className="stat-content">
            <h3>{stats.departments}</h3>
            <p>Departments</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <FaList />
          </div>
          <div className="stat-content">
            <h3>{stats.brochures}</h3>
            <p>Total Brochures</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <FaChartBar />
          </div>
          <div className="stat-content">
            <h3>{stats.emails}</h3>
            <p>Emails Sent</p>
          </div>
        </div>
      </div>
      
      <div className="section">
        <h2>College Management</h2>
        <p>Manage your college departments and access controls</p>
        
        <div className="grid">
          <Card
            title="Add Department"
            description="Create new department under your college"
            icon={FaPlus}
            onClick={() => navigate('/add-department')}
            accent
          />
          
          <Card
            title="Registered Departments"
            description="View all departments in your college"
            icon={FaList}
            onClick={() => navigate('/registered-departments')}
          />
          
          <Card
            title="Department Login"
            description="Access department dashboard"
            icon={FaLock}
            onClick={() => navigate('/department-login')}
          />
        </div>
      </div>
      
      <div className="quick-links">
        <h3>Quick Actions</h3>
        <div className="link-buttons">
          <button 
            className="btn-secondary"
            onClick={() => {
              // View college profile
              if (college) {
                navigate(`/college/${college.id}`);
              }
            }}
          >
            View College Profile
          </button>
          <button 
            className="btn-secondary"
            onClick={() => alert('Update feature coming soon!')}
          >
            Update College Info
          </button>
          <button 
            className="btn-secondary"
            onClick={() => alert('Reports feature coming soon!')}
          >
            Download Reports
          </button>
        </div>
      </div>
    </div>
  );
};

export default CollegeDashboard;
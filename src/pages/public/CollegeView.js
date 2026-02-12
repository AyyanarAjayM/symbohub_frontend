import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BackButton from '../../components/BackButton';
import Card from '../../components/Card';
import { FaSpinner } from 'react-icons/fa';
import Alert from '../../components/Alert';


const CollegeView = () => {
  const { collegeId } = useParams();
  const navigate = useNavigate();
  const { getCollegeDetails, getCollegeDepartments } = useApp();
  
  const [college, setCollege] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // useEffect(() => {
  //   loadCollegeData();
  // }, [collegeId]);
  useEffect(() => {
  if (!collegeId) return;
  loadCollegeData();
}, [collegeId]);

useEffect(() => {
  if (!collegeId) {
    console.error("College ID is missing in URL");
    return;
  }
  loadCollegeData();
}, [collegeId]);

  const loadCollegeData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const collegeData = await getCollegeDetails(collegeId);
      setCollege(collegeData);
      
      const deptsData = await getCollegeDepartments(collegeId);
      setDepartments(deptsData);
      
    } catch (error) {
      setError(error.message || 'Failed to load college data');
      console.error('Error loading college:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page">
        <BackButton to="/" />
        <div className="loading-state">
          <FaSpinner className="spinner" />
          <p>Loading college information...</p>
        </div>
      </div>
    );
  }


  if (error || !college) {
    return (
      <div className="page">
        <BackButton to="/" />
        <div className="error-state">
          <h2>{error || 'College not found'}</h2>
          <p>The requested college does not exist or is not approved yet.</p>
          <button className="main-btn" onClick={() => navigate('/')}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <BackButton to="/" />
      
      {error && <Alert type="error" message={error} />}
      
      <div className="college-header">
        <h1>{college.name}</h1>
        <p className="college-info">
          <strong>Email:</strong> {college.email} | 
          <strong>Address:</strong> {college.address}
        </p>
        <p className="college-status">
          Status: <span className="status-badge approved">Approved</span>
          | Registered: {college.registrationDate}
        </p>
      </div>

      <div className="section">
        <h2>Departments</h2>
        <p>Select a department to view brochures and events</p>
        
        {departments.length === 0 ? (
          <div className="empty-state">
            <p>No departments registered for this college yet.</p>
          </div>
        ) : (
          <div className="grid">
            {departments.map(dept => (
              <Card
                key={dept.id}
                title={dept.name}
                description={dept.email}
                to={`/college/${collegeId}/department/${dept.id}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="stats-box">
        <div className="stat-item">
          <h3>{departments.length}</h3>
          <p>Departments</p>
        </div>
        <div className="stat-item">
          <h3>{college.brochureCount || 0}</h3>
          <p>Total Brochures</p>
        </div>
        <div className="stat-item">
          <h3>{college.emailCount || 0}</h3>
          <p>Emails Sent</p>
        </div>
      </div>
    </div>
  );
};

export default CollegeView;
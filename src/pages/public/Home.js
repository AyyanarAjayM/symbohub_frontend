import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Card from '../../components/Card';
import { FaUniversity, FaPlus, FaSpinner } from 'react-icons/fa';
import Alert from '../../components/Alert';

const Home = () => {
  const { state, fetchApprovedColleges } = useApp();
  const [loading, setLoading] = useState(true);
  const [searchDistrict, setSearchDistrict] = useState('');

  const filteredColleges = state.approvedColleges.filter(college => {
    if (!searchDistrict) return true;
    return college.address?.toLowerCase().includes(searchDistrict.toLowerCase());
  });

  useEffect(() => {
    loadColleges();
  }, []);

  const loadColleges = async () => {
    try {
      setLoading(true);
      await fetchApprovedColleges();
    } catch (error) {
      console.error('Failed to load colleges:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Welcome to Symbo<span className="accent">HUB</span></h1>
        <p className="subtitle">Smart Event Hub - Explore colleges, departments, and upcoming events</p>
      </div>

      {state.error && <Alert type="error" message={state.error} />}

      <div className="section">
        <h2>Explore Approved Colleges</h2>
        <p className="section-description">
          Click a college to explore departments and brochures. No login required.
        </p>
        
        {loading ? (
          <div className="loading-state">
            <FaSpinner className="spinner" />
            <p>Loading colleges...</p>
          </div>
        ) : (
          <>
            <div className="search-container" style={{ marginBottom: '2rem' }}>
              <input
                type="text"
                placeholder="Search colleges by district..."
                value={searchDistrict}
                onChange={(e) => setSearchDistrict(e.target.value)}
                style={{ 
                  width: '100%', 
                  padding: '1rem', 
                  borderRadius: '8px', 
                  border: '1px solid #ddd',
                  fontSize: '1rem'
                }}
              />
            </div>
            
            {filteredColleges.length === 0 ? (
              <div className="empty-state">
                <p>{searchDistrict ? `No colleges found in "${searchDistrict}".` : 'No colleges have been approved yet.'}</p>
              </div>
            ) : (
              <div className="grid">
                {filteredColleges.map(college => (
                  <Card
                    key={college.id}
                    title={college.name}
                    description={college.address}
                    icon={FaUniversity}
                    to={`/college/${college.id}`}
                    accent
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <div className="section">
        <h2>For Colleges</h2>
        <p className="section-description">
          Register your college to start managing departments and events.
        </p>
        <Link to="/college-register" className="main-btn">
          <FaPlus /> Register College
        </Link>
      </div>

      <div className="info-box">
        <h3>📋 How it works</h3>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>Public Access</h4>
              <p>Browse approved colleges and events without login</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>College Registration</h4>
              <p>Register with staff ID for verification</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>Admin Approval</h4>
              <p>Admin verifies and approves colleges</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <div className="step-content">
              <h4>Event Management</h4>
              <p>Departments upload brochures and track emails</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BackButton from '../../components/BackButton';
import { FaSpinner } from 'react-icons/fa';
import Alert from '../../components/Alert';

const DepartmentView = () => {
  const { collegeId, departmentId } = useParams();
  const navigate = useNavigate();
  const { getCollegeDetails, getDepartmentBrochures } = useApp();
  
  const [college, setCollege] = useState(null);
  const [department, setDepartment] = useState(null);
  const [brochures, setBrochures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDepartmentData();
  }, [collegeId, departmentId]);

  const loadDepartmentData = async () => {
    try {
      setLoading(true);
      setError('');
      
      // First get college details
      const collegeData = await getCollegeDetails(collegeId);
      setCollege(collegeData);
      
      // Find the specific department from college's departments
      const dept = collegeData.departments?.find(d => d.id.toString() === departmentId);
      if (!dept) {
        throw new Error('Department not found');
      }
      setDepartment(dept);
      
      // Get department brochures
      const brochuresData = await getDepartmentBrochures(collegeId, departmentId);
      setBrochures(brochuresData);
      
    } catch (error) {
      setError(error.message || 'Failed to load department data');
      console.error('Error loading department:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page">
        <BackButton to={`/college/${collegeId}`} />
        <div className="loading-state">
          <FaSpinner className="spinner" />
          <p>Loading department information...</p>
        </div>
      </div>
    );
  }

  if (error || !department) {
    return (
      <div className="page">
        <BackButton to={`/college/${collegeId}`} />
        <div className="error-state">
          <h2>{error || 'Department not found'}</h2>
          <p>The requested department does not exist.</p>
          <button className="main-btn" onClick={() => navigate(`/college/${collegeId}`)}>
            Back to College
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <BackButton to={`/college/${collegeId}`} />
      
      {error && <Alert type="error" message={error} />}
      
      <div className="department-header">
        <h1>{department.name}</h1>
        <p className="dept-info">
          <strong>College:</strong> {college?.name} | 
          <strong>Email:</strong> {department.email}
        </p>
      </div>

      <div className="section">
        <h2>📚 Brochures & Events</h2>
        <p>Upcoming and past events organized by this department</p>
        
        {brochures.length === 0 ? (
          <div className="empty-state">
            <p>No brochures uploaded yet.</p>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Brochure Title</th>
                <th>Upload Date</th>
                <th>File Type</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {brochures.map((brochure, index) => (
                <tr key={brochure.id}>
                  <td>{index + 1}</td>
                  <td>{brochure.title}</td>
                  <td>{brochure.uploadDate}</td>
                  <td>
                    <span className="file-type-badge">{brochure.fileType}</span>
                  </td>
                  <td>
                    <button 
                      className="btn-secondary"
                      onClick={() => {
                        // In a real app, you'd open the file or show preview
                        alert(`Opening brochure: ${brochure.title}`);
                      }}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="info-box">
        <h3>📧 Contact Department</h3>
        <div className="contact-info">
          <p><strong>Email:</strong> {department.email}</p>
          <p><strong>College:</strong> {college?.name}</p>
          <p><strong>Address:</strong> {college?.address}</p>
        </div>
      </div>
    </div>
  );
};

export default DepartmentView;
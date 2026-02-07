import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import BackButton from '../../components/BackButton';
import Alert from '../../components/Alert';
import { FaPlus, FaTrash, FaUpload, FaSpinner, FaFile } from 'react-icons/fa';

const UploadBrochure = () => {
  const navigate = useNavigate();

  const { state, uploadBrochure, fetchApprovedColleges, getCollegeDepartments } = useApp();
const [collegeDepartments, setCollegeDepartments] = useState({});
const [description, setDescription] = useState('');

  const [brochureTitle, setBrochureTitle] = useState('');
  const [selectedColleges, setSelectedColleges] = useState([]);
  const [selectedDepts, setSelectedDepts] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [previewData, setPreviewData] = useState([]);
  const [brochureFile, setBrochureFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [loadingColleges, setLoadingColleges] = useState(true);

  useEffect(() => {
    loadColleges();
  }, []);

 const loadColleges = async () => {
  try {
    setLoadingColleges(true);

    const collegesData = await fetchApprovedColleges();

    // ✅ Prevent undefined crash
    setColleges(collegesData || []);

  } catch (error) {
    console.error('Failed to load colleges:', error);
    setColleges([]);   // safety
  } finally {
    setLoadingColleges(false);
  }
};


 const handleCollegeSelect = async (collegeId) => {
  let updated;

  if (selectedColleges.includes(collegeId)) {
    updated = selectedColleges.filter(id => id !== collegeId);
  } else {
    updated = [...selectedColleges, collegeId];

    // 🔥 Load departments for this college if not already loaded
    if (!collegeDepartments[collegeId]) {
      try {
        const depts = await getCollegeDepartments(collegeId);
        setCollegeDepartments(prev => ({
          ...prev,
          [collegeId]: depts || []
        }));
      } catch (error) {
        console.error("Failed to load departments:", error);
      }
    }
  }

  setSelectedColleges(updated);
  setSelectedDepts([]);
};


  const handleDeptSelect = (deptId) => {
    if (selectedDepts.includes(deptId)) {
      setSelectedDepts(selectedDepts.filter(id => id !== deptId));
    } else {
      setSelectedDepts([...selectedDepts, deptId]);
    }
  };

  const generatePreview = () => {
    if (selectedColleges.length === 0 || selectedDepts.length === 0) {
      setErrors({ preview: 'Select at least one college and department' });
      return;
    }

    const preview = selectedDepts.map(deptId => {
      for (const college of colleges) {
        if (selectedColleges.includes(college.id)) {
         const dept = collegeDepartments[college.id]?.find(d => d.id === deptId);

          if (dept) {
            return {
              collegeId: college.id,
              collegeName: college.name,
              deptId: dept.id,
              deptName: dept.name,
              deptEmail: dept.email
            };
          }
        }
      }
      return null;
    }).filter(Boolean);

    setPreviewData(preview);
    setErrors({});
  };

  const removeFromPreview = (index) => {
    const newPreview = [...previewData];
    const removed = newPreview.splice(index, 1)[0];
    setPreviewData(newPreview);
    
    // Remove from selected departments
    setSelectedDepts(selectedDepts.filter(id => id !== removed.deptId));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!brochureTitle.trim()) newErrors.title = 'Brochure title is required';
    if (!brochureFile) newErrors.file = 'Brochure file is required';
    if (previewData.length === 0) newErrors.preview = 'Add at least one department to preview';
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
     const brochureData = {
  title: brochureTitle,
  description: description,
  file: brochureFile,
  departmentIds: selectedDepts
};

      
      await uploadBrochure(brochureData, brochureFile, selectedDepts);

      // Reset form
      setBrochureTitle('');
      setSelectedColleges([]);
      setDescription('');        
      setSelectedDepts([]);
      setPreviewData([]);
      setBrochureFile(null);
      setErrors({});
      
      navigate('/brochure-success');
      
    } catch (error) {
      console.error('Upload failed:', error);
    }
  };

  return (
    <div className="page">
      <BackButton to="/department-dashboard" />
      
      <div className="form-container">
        <h1>Upload Brochure</h1>
        <p className="form-description">
          Create and distribute brochures to multiple colleges and departments
        </p>
        
        {state.error && <Alert type="error" message={state.error} />}
        
        <form onSubmit={handleSubmit} className="form">
          {/* Brochure Details */}
          <div className="form-section">
            <h3>Brochure Details</h3>
            <div className="form-group">
              <label htmlFor="brochureTitle">Brochure Title *</label>
              <input
                id="brochureTitle"
                type="text"
                value={brochureTitle}
                
                onChange={(e) => {
                  setBrochureTitle(e.target.value);
                  setErrors({ ...errors, title: '' });
                }}
                placeholder="e.g., AI Workshop 2024"
                className={errors.title ? 'error' : ''}
                disabled={state.loading}
              />
              {errors.title && <span className="error-message">{errors.title}</span>}
            </div>
            <div className="form-group">
  <label>Description *</label>
  <textarea
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    placeholder="Enter brochure description"
    className="textarea"
    disabled={state.loading}
  />
</div>

            
            <div className="form-group">
              <label htmlFor="brochureFile">Brochure File *</label>
              <div className="file-upload">
                <input
                  id="brochureFile"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => {
                    setBrochureFile(e.target.files[0]);
                    setErrors({ ...errors, file: '' });
                  }}
                  className="file-input"
                  disabled={state.loading}
                />
                <label htmlFor="brochureFile" className="file-label">
                  {brochureFile ? (
                    <>
                      <FaFile /> {brochureFile.name}
                    </>
                  ) : (
                    'Choose File (PDF/DOC)'
                  )}
                </label>
                {errors.file && <span className="error-message">{errors.file}</span>}
                <p className="file-hint">Supported formats: PDF, DOC, DOCX. Max size: 5MB</p>
              </div>
            </div>
          </div>
          
          {/* College Selection */}
          <div className="form-section">
            <h3>Select Colleges</h3>
            <p className="section-hint">Select colleges to distribute this brochure</p>
            
            {loadingColleges ? (
              <div className="loading-state">
                <FaSpinner className="spinner" />
                <p>Loading colleges...</p>
              </div>
            ) : (
              <div className="selection-grid">
                {colleges.map(college => (
                  <div key={college.id} className="selection-item">
                    <input
                      type="checkbox"
                      id={`college-${college.id}`}
                      checked={selectedColleges.includes(college.id)}
                      onChange={() => handleCollegeSelect(college.id)}
                      disabled={state.loading}
                    />
                    <label htmlFor={`college-${college.id}`}>
                      {college.name}
                    </label>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Department Selection */}
          <div className="form-section">
            <h3>Select Departments</h3>
            <p className="section-hint">
              Select departments within the chosen colleges
            </p>
            
            {selectedColleges.length === 0 ? (
              <div className="alert alert-info">
                Select colleges first to see their departments
              </div>
            ) : (
              <div className="selection-grid">
              {colleges
  .filter(college => selectedColleges.includes(college.id))
  .map(college => (
    <div key={college.id} className="college-section">
      <h4>{college.name}</h4>

      {collegeDepartments[college.id]?.length === 0 ? (
        <p>No departments found</p>
      ) : (
        <div className="dept-list">
          {collegeDepartments[college.id]?.map(dept => (
            <div key={dept.id} className="selection-item">
              <input
                type="checkbox"
                checked={selectedDepts.includes(dept.id)}
                onChange={() => handleDeptSelect(dept.id)}
              />
              <label>
                {dept.name} ({dept.email})
              </label>
            </div>
          ))}
        </div>
      )}
    </div>
))}

              </div>
            )}
          </div>
          
          {/* Preview Button */}
          <button
            type="button"
            className="btn-secondary full-width"
            onClick={generatePreview}
            disabled={state.loading}
          >
            <FaPlus /> Add to Preview
          </button>
          
          {errors.preview && (
            <span className="error-message">{errors.preview}</span>
          )}
          
          {/* Preview Table */}
          {previewData.length > 0 && (
            <div className="form-section">
              <h3>Preview Distribution</h3>
              <table className="data-table preview-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>College</th>
                    <th>Department</th>
                    <th>Email</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {previewData.map((item, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{item.collegeName}</td>
                      <td>{item.deptName}</td>
                      <td>{item.deptEmail}</td>
                      <td>
                        <button
                          type="button"
                          className="btn-icon danger"
                          onClick={() => removeFromPreview(index)}
                          disabled={state.loading}
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="preview-summary">
                Total: {previewData.length} department(s) will receive this brochure
              </p>
            </div>
          )}
          
          {/* Form Notes */}
          <div className="form-note">
            <h4>📋 Distribution Process:</h4>
            <ul>
              <li>Brochure will be emailed to all selected departments</li>
              <li>Public users can view the brochure in department pages</li>
              <li>Email history will be recorded for tracking</li>
              <li>Cannot be undone after submission</li>
            </ul>
          </div>
          
          {/* Submit Button */}
          <button
            type="submit"
            className="main-btn full-width"
            disabled={state.loading || previewData.length === 0}
          >
            {state.loading ? (
              <>
                <FaSpinner className="spinner" /> Uploading...
              </>
            ) : (
              <>
                <FaUpload /> Upload & Distribute Brochure
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadBrochure;
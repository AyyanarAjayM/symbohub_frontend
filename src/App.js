import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';

// Public Routes
import Home from './pages/public/Home';
import CollegeView from './pages/public/CollegeView';
import DepartmentView from './pages/public/DepartmentView';

// College Routes
import CollegeRegister from './pages/college/CollegeRegister';
import CollegeSuccess from './pages/college/CollegeSuccess';
import CollegeLogin from './pages/college/CollegeLogin';
import CollegeDashboard from './pages/college/CollegeDashboard';
import AddDepartment from './pages/college/AddDepartment';
import RegisteredDepartments from './pages/college/RegisteredDepartments';

// Department Routes
import DepartmentLogin from './pages/department/DepartmentLogin';
import DepartmentDashboard from './pages/department/DepartmentDashboard';
import UploadBrochure from './pages/department/UploadBrochure';
import EmailHistory from './pages/department/EmailHistory';
import BrochureSuccess from './pages/department/BrochureSuccess';

// Admin Routes
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminPending from './pages/admin/Adminpending';
import AdminApproved from './pages/admin/AdminApproved';

import './App.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="app">
          <Header />
          <main className="main-content">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/college/:collegeId" element={<CollegeView />} />
              <Route path="/college/:collegeId/department/:departmentId" element={<DepartmentView />} />
              
              {/* College Routes */}
              <Route path="/college-register" element={<CollegeRegister />} />
              <Route path="/college-success" element={<CollegeSuccess />} />
              <Route path="/college-login" element={<CollegeLogin />} />
              <Route path="/college-dashboard" element={<CollegeDashboard />} />
              <Route path="/add-department" element={<AddDepartment />} />
              <Route path="/registered-departments" element={<RegisteredDepartments />} />
              
              {/* Department Routes */}
              <Route path="/department-login" element={<DepartmentLogin />} />
              <Route path="/department-dashboard" element={<DepartmentDashboard />} />
              <Route path="/upload-brochure" element={<UploadBrochure />} />
              <Route path="/email-history" element={<EmailHistory />} />
              <Route path="/brochure-success" element={<BrochureSuccess />} />
              
              {/* Admin Routes */}
              <Route path="/admin-login" element={<AdminLogin />} />
              <Route path="/admin-dashboard" element={<AdminDashboard />} />
              <Route path="/admin-pending" element={<AdminPending />} />
              <Route path="/admin-approved" element={<AdminApproved />} />
              
              {/* Catch all */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const collegeApi = {
  // College endpoints
  registerCollege: async (formData) => {
    const data = new FormData();
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('password', formData.password);
    data.append('address', formData.address);
    
    if (formData.staffIdFile) {
      data.append('staffIdFile', formData.staffIdFile);
    }

    return api.post('/colleges/register', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
 // Add these endpoints:
 getCollegeDetails: async (collegeId) => {
  return api.get(`/colleges/${collegeId}`);
},

  getCollegeProfile: async () => {
    return api.get('/colleges/profile');
  },
getMyDepartments: async () => {
  return api.get('/colleges/departments');
},
  getDepartmentProfile: async () => {
    return api.get('/departments/profile');
  },

getDepartmentBrochures: async (departmentId) => {
  return api.get(`/departments/public/${departmentId}/brochures`);
},

  getDepartmentStats: async (departmentId) => {
    return api.get(`/departments/${departmentId}/dashboard`);
  },

getCollegeDepartmentsByCollegeId: async (collegeId) => {
  return api.get(`/departments/college/${collegeId}`);
}

,
  loginCollege: async (credentials) => {
    return api.post('/colleges/login', credentials);
  },

  getCollegeDashboard: async () => {
    return api.get('/colleges/dashboard');
  },

  getApprovedColleges: async () => {
    return api.get('/colleges/approved');
  },

  getPendingColleges: async () => {
    return api.get('/colleges/pending');
  },

  // Department endpoints
  addDepartment: async (departmentData) => {
    return api.post('/departments', departmentData);
  },

  loginDepartment: async (credentials) => {
    return api.post('/departments/login', credentials);
  },

  // Brochure endpoints
 uploadBrochure: async (brochureData) => {
  const formData = new FormData();

  formData.append('title', brochureData.title);
  formData.append('description', brochureData.description);
  formData.append('file', brochureData.file);

  // selected departments (target)
  brochureData.departmentIds.forEach(id => {
    formData.append('departmentIds', id);
  });

  // ✅ logged-in department (sender)
  formData.append('departmentId', brochureData.departmentId);

  // optional (if backend expects)
  formData.append('sendEmail', true);

  return api.post('/brochures/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
}

,
  getEmailHistory: async (departmentId) => {
    return api.get(`/departments/${departmentId}/email-history`);
  },

  // Admin endpoints
 // Admin endpoints
adminLogin: async (credentials) => {
  return api.post('/admin/login', credentials);
},

getAdminDashboard: async () => {
  return api.get('/admin/dashboard');
},

// ✅ ADD THESE TWO
getPendingCollegesAdmin: async () => {
  return api.get('/admin/colleges/pending');
},

getApprovedCollegesAdmin: async () => {
  return api.get('/admin/colleges/approved');
},

approveCollege: async (collegeId) => {
  return api.put(`/admin/colleges/${collegeId}/approve`);
},

rejectCollege: async (collegeId) => {
  return api.put(`/admin/colleges/${collegeId}/reject`);
},

deleteCollege: async (collegeId) => {
  return api.delete(`/admin/colleges/${collegeId}`);
},

deleteDepartment: async (departmentId) => {
  return api.delete(`/admin/departments/${departmentId}`);
},

};

export default api;
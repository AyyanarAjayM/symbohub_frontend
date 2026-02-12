import React, { createContext, useState, useContext, useEffect } from 'react';
import { collegeApi } from '../services/Api';
import BrochureSuccess from '../pages/department/BrochureSuccess';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [state, setState] = useState({
    currentUser: null,
    userType: null,
    approvedColleges: [],
    pendingColleges: [],
    loading: false,
    error: null,
  });

  // Load initial data
  useEffect(() => {
    loadApprovedColleges();
   
  }, []);
  useEffect(() => {
  if (state.userType === 'admin') {
    getAdminPendingColleges();
  }
}, [state.userType]);

const getCollegeProfile = async () => {
    try {
      const response = await collegeApi.getCollegeProfile();
      return response.data.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch college profile');
    }
  };
  const getMyDepartments = async () => {
  try {
    const response = await collegeApi.getMyDepartments();
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch departments');
  }
};

const getCollegeDepartments = async (collegeId) => {
  try {
    const response = await collegeApi.getCollegeDepartmentsByCollegeId(collegeId);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch college departments');
  }
};




  const getDepartmentProfile = async () => {
    try {
      const response = await collegeApi.getDepartmentProfile();
      return response.data.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch department profile');
    }
  };

 const getMyBrochures = async () => {
  const deptId = state.currentUser?.departmentId;
  if (!deptId) throw new Error("Department ID missing");

  const response = await collegeApi.getDepartmentBrochures(deptId);
  return response.data.data;
};

const getDepartmentBrochures = async (departmentId) => {
  try {
    const response = await collegeApi.getDepartmentBrochures(departmentId);
    return response.data.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Failed to fetch department brochures'
    );
  }
};

const getDepartmentStats = async () => {
  const response = await collegeApi.getDepartmentStats(
    state.currentUser?.departmentId
  );

  return response.data.data.stats; // important
};



  const getEmailHistory = async () => {
  try {
    const response = await collegeApi.getEmailHistory(state.currentUser?.id);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch email history');
  }
};


  const getCollegeDetails = async (collegeId) => {
    try {
      const response = await collegeApi.getCollegeDetails(collegeId);
      return response.data.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch college details');
    }
  };

 

 const createDepartment = async (departmentData) => {
  try {
    const payload = {
      ...departmentData,
      collegeId: state.currentUser?.collegeId
    };

    console.log("Payload:", payload);

    const response = await collegeApi.addDepartment(payload);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to create department');
  }
};


  const deleteDepartment = async (departmentId) => {
    try {
      await collegeApi.deleteDepartment(departmentId);
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to delete department');
    }
  };
  // Public functions
  const registerCollege = async (collegeData) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const response = await collegeApi.registerCollege(collegeData);
      
      if (response.data.success) {
        const newCollege = response.data.data;
        setState(prev => ({
          ...prev,
          pendingColleges: [...prev.pendingColleges, newCollege],
          loading: false,
        }));
        return newCollege;
      } else {
        throw new Error(response.data.message || 'Registration failed');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Registration failed. Please try again later.';
      setState(prev => ({ ...prev, error: errorMessage, loading: false }));
      throw new Error(errorMessage);
    }
  };

  // const collegeLogin = async (email, password) => {
  //   try {
  //     setState(prev => ({ ...prev, loading: true, error: null }));
  //     const response = await collegeApi.loginCollege({ email, password });
  //     console.log("Full login response:", response.data);
  //     if (response.data.success) {
  //       const { token, user } = response.data.data;
  //       localStorage.setItem('token', token);
  //       localStorage.setItem('userType', 'college');
  //       localStorage.setItem('user', JSON.stringify(user));
  //         console.log("Logged user:", user);
  //       setState(prev => ({
  //         ...prev,
  //         currentUser: user,
  //         userType: 'college',
  //         loading: false,
  //       }));
  //       return user;
  //     }
  //   } catch (error) {
  //     const errorMessage = error.response?.data?.message || 'Invalid credentials or college not approved';
  //     setState(prev => ({ ...prev, error: errorMessage, loading: false }));
  //     throw new Error(errorMessage);
  //   }
  // };
  const collegeLogin = async (email, password) => {
  try {
    setState(prev => ({ ...prev, loading: true, error: null }));
    const response = await collegeApi.loginCollege({ email, password });

    if (response.data.success) {
      const loginData = response.data.data;

      const token = loginData.token;

      // Entire data object is the user
      const user = {
        id: loginData.id,
        collegeId: loginData.collegeId,
        name: loginData.name,
        email: loginData.email,
        role: loginData.role
      };

      localStorage.setItem('token', token);
      localStorage.setItem('userType', 'college');
      localStorage.setItem('user', JSON.stringify(user));

      setState(prev => ({
        ...prev,
        currentUser: user,
        userType: 'college',
        loading: false,
      }));

      return user;
    }
  } catch (error) {
    const errorMessage = error.response?.data?.message || 'Invalid credentials';
    setState(prev => ({ ...prev, error: errorMessage, loading: false }));
    throw new Error(errorMessage);
  }
};


  // const departmentLogin = async (email, password) => {
  //   try {
  //     setState(prev => ({ ...prev, loading: true, error: null }));
  //     const response = await collegeApi.loginDepartment({ email, password });
      
  //     if (response.data.success) {
  //       const { token, user } = response.data.data;
  //       localStorage.setItem('token', token);
  //       localStorage.setItem('userType', 'department');
  //       localStorage.setItem('user', JSON.stringify(user));
        
  //       setState(prev => ({
  //         ...prev,
  //         currentUser: user,
  //         userType: 'department',
  //         loading: false,
  //       }));
  //       return user;
  //     }
  //   } catch (error) {
  //     const errorMessage = error.response?.data?.message || 'Invalid department credentials';
  //     setState(prev => ({ ...prev, error: errorMessage, loading: false }));
  //     throw new Error(errorMessage);
  //   }
  // };
  const departmentLogin = async (email, password) => {
  try {
    setState(prev => ({ ...prev, loading: true, error: null }));
    const response = await collegeApi.loginDepartment({ email, password });

    if (response.data.success) {
      const loginData = response.data.data;

      const token = loginData.token;

      const user = {
        id: loginData.id,
        departmentId: loginData.departmentId,
        collegeId: loginData.collegeId,
        name: loginData.name,
        email: loginData.email,
        role: loginData.role
      };

      localStorage.setItem('token', token);
      localStorage.setItem('userType', 'department');
      localStorage.setItem('user', JSON.stringify(user));

      setState(prev => ({
        ...prev,
        currentUser: user,
        userType: 'department',
        loading: false,
      }));

      return user;
    }
  } catch (error) {
    const errorMessage = error.response?.data?.message || 'Invalid department credentials';
    setState(prev => ({ ...prev, error: errorMessage, loading: false }));
    throw new Error(errorMessage);
  }
};


  // const addDepartment = async (departmentData) => {
  //   try {
  //     setState(prev => ({ ...prev, loading: true, error: null }));
  //     const response = await collegeApi.addDepartment(departmentData);
      
  //     if (response.data.success) {
  //       const newDepartment = response.data.data;
        
  //       // Update current college departments
  //       if (state.currentUser) {
  //         const updatedUser = {
  //           ...state.currentUser,
  //           departments: [...state.currentUser.departments, newDepartment],
  //         };
          
  //         localStorage.setItem('user', JSON.stringify(updatedUser));
  //         setState(prev => ({
  //           ...prev,
  //           currentUser: updatedUser,
  //           loading: false,
  //         }));
  //       }
        
  //       return newDepartment;
  //     }
  //   } catch (error) {
  //     const errorMessage = error.response?.data?.message || 'Failed to add department';
  //     setState(prev => ({ ...prev, error: errorMessage, loading: false }));
  //     throw new Error(errorMessage);
  //   }
  // };

  const uploadBrochure = async (brochureData) => {
  try {
    setState(prev => ({ ...prev, loading: true, error: null }));

    // ✅ Add logged-in departmentId
    const payload = {
      ...brochureData,
      departmentId: state.currentUser?.departmentId
    };

    console.log("Upload payload:", payload); // debug

    const response = await collegeApi.uploadBrochure(payload);

    if (response.data.success) {
      return response.data.data;
    }
  } catch (error) {
    const errorMessage =
      error.response?.data?.message ||
      'Failed to upload brochure';

    setState(prev => ({ ...prev, error: errorMessage, loading: false }));
    throw new Error(errorMessage);
  }
};

const loadApprovedColleges = async () => {
  try {
    const response = await collegeApi.getApprovedColleges();
    if (response.data.success) {
      setState(prev => ({
        ...prev,
        approvedColleges: response.data.data
      }));
      return response.data.data;   // ⭐ RETURN DATA
    }
    return [];
  } catch (error) {
    console.error("Failed to load colleges", error);
    return [];
  }
};

const loadPendingCollegesAdmin = async () => {
  try {
    const response = await collegeApi.getPendingCollegesAdmin();
    if (response.data.success) {
      setState(prev => ({
        ...prev,
        pendingColleges: response.data.data,
      }));
    }
  } catch (error) {
    console.error('Failed to load admin pending colleges:', error);
  }
};


const adminLogin = async (username, password) => {
  try {
    setState(prev => ({ ...prev, loading: true, error: null }));
    console.log('Admin login attempt:', { username }); // Log username (not password)
    
    const response = await collegeApi.adminLogin({ username, password });
    
    console.log('Admin login full response:', response); // Debug log
    
    if (response.data && response.data.success) {
      const { token, user } = response.data.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('userType', 'admin');
      localStorage.setItem('user', JSON.stringify(user));
      
      setState(prev => ({
        ...prev,
        currentUser: user,
        userType: 'admin',
        loading: false,
      }));
      return user;
    } else {
      // Check the actual error structure
      console.log('Response data structure:', response.data);
      const errorMessage = response.data?.message || 'Login failed';
      setState(prev => ({ ...prev, error: errorMessage, loading: false }));
      throw new Error(errorMessage);
    }
  } catch (error) {
    console.error('Full admin login error:', error);
    console.error('Error response:', error.response?.data);
    
    // Get detailed error message
    let errorMessage = 'Invalid admin credentials';
    
    if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.data?.error) {
      errorMessage = error.response.data.error;
    } else if (error.response?.status === 401) {
      errorMessage = 'Invalid username or password';
    }
    
    console.log('Setting error message:', errorMessage);
    setState(prev => ({ ...prev, error: errorMessage, loading: false }));
    throw new Error(errorMessage);
  }
};
// Admin dashboard stats
const getAdminStats = async () => {
  const response = await collegeApi.getAdminDashboard();
  return response.data.data;
};

// Admin approved colleges
const getAdminApprovedColleges = async () => {
  const response = await collegeApi.getApprovedCollegesAdmin();
  return response.data.data;
};

// Admin pending colleges (ADMIN endpoint, not public)
const getAdminPendingColleges = async () => {
  const response = await collegeApi.getPendingCollegesAdmin();
  return response.data.data;
};

// Admin delete college
const deleteCollegeAdmin = async (collegeId) => {
  await collegeApi.deleteCollege(collegeId);
};

// Admin delete department
const deleteDepartmentAdmin = async (departmentId) => {
  await collegeApi.deleteDepartment(departmentId);
};


  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    localStorage.removeItem('user');
    setState({
      currentUser: null,
      userType: null,
      approvedColleges: state.approvedColleges,
      pendingColleges: state.pendingColleges,
      loading: false,
      error: null,
    });
  };
const approveCollege = async (collegeId) => {
  await collegeApi.approveCollege(collegeId);
};

const rejectCollege = async (collegeId) => {
  await collegeApi.rejectCollege(collegeId);
};

  // Initialize user from localStorage
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userType = localStorage.getItem('userType');
    const userStr = localStorage.getItem('user');
    
    if (token && userType && userStr) {
      try {
        const user = JSON.parse(userStr);
        setState(prev => ({
          ...prev,
          currentUser: user,
          userType,
        }));
      } catch (error) {
        console.error('Failed to parse user from localStorage:', error);
        logout();
      }
    }
  }, []);

  return (
 <AppContext.Provider
  value={{
    state,
    
    // Auth
    registerCollege,
    loginCollege: collegeLogin,
   loginDepartment: departmentLogin,

    adminLogin,
    logout,
    
    // Colleges
    fetchApprovedColleges: loadApprovedColleges,
    getCollegeProfile,
  getMyDepartments,
    getCollegeDetails,
    
    
    // Departments
    createDepartment,

    
    getDepartmentProfile,
    getMyBrochures,
    getDepartmentBrochures,
    getDepartmentStats,
    getEmailHistory,
  
    deleteDepartment,
    
    // Admin actions
    approveCollege,
    rejectCollege,
    deleteCollegeAdmin,
    deleteDepartmentAdmin,
    getAdminStats,
    getAdminApprovedColleges,
    getAdminPendingColleges,
    getMyDepartments,
    getCollegeDepartments,
    // Brochures
    uploadBrochure,
  }}
>
  {children}
</AppContext.Provider>

  );
};
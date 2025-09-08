import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, userType }) => {
  const token = userType === 'admin' ? localStorage.getItem('adminToken') : localStorage.getItem('userToken');
  const storedUserType = localStorage.getItem('userType');

  // Check if user is authenticated and has correct user type
  if (!token || storedUserType !== userType) {
    // Redirect to appropriate login page
    const redirectPath = userType === 'admin' ? '/admin/login' : '/login';
    return <Navigate to={redirectPath} replace />;
  }

  return children;
};

export default ProtectedRoute;
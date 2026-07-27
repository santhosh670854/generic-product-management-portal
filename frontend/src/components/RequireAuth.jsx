import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function RequireAuth({ children }) {
  const { token } = useAuth() || {};
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}

export default RequireAuth;

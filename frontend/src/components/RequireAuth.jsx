import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function RequireAuth({ children, redirectTo = '/admin/login' }) {
  const { token } = useAuth() || {};
  if (!token) {
    return <Navigate to={redirectTo} replace />;
  }
  return children;
}

export default RequireAuth;

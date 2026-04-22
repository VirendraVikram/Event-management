import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const RoleRoute = ({ role }) => {
  const { token, role: userRole } = useSelector((state) => state.auth);
  if (!token) return <Navigate to="/" replace />;
  if (userRole !== role) return <Navigate to="/" replace />;
  return <Outlet />;
};

export default RoleRoute;

import React from 'react';
import { Navigate } from 'react-router-dom';

export default function PrivateRoute({ children, requireAdmin = false }) {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  if (!token) return <Navigate to="/login" replace />;
  if (requireAdmin && role !== 'admin') return <div>Forbidden: admin only</div>;
  return children;
}
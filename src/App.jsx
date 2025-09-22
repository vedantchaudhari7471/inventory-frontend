import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Inventory from './pages/Inventory';
import AdminPanel from './pages/AdminPanel';
import PrivateRoute from './components/PrivateRoute';

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>📦 Inventory Manager</h1>
      <nav>
        <Link to="/">Home</Link> | <Link to="/inventory">Inventory</Link> | <Link to="/admin">Admin</Link> | <Link to="/login">Login</Link>
      </nav>
      <Routes>
        <Route path="/" element={<div>Welcome — open Inventory or Login.</div>} />
        <Route path="/login" element={<Login />} />
        <Route path="/inventory" element={
          <PrivateRoute>
            <Inventory />
          </PrivateRoute>
        } />
        <Route path="/admin" element={
          <PrivateRoute requireAdmin>
            <AdminPanel />
          </PrivateRoute>
        } />
      </Routes>
    </div>
  );
}
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import AddProject from './pages/AddProject';
import Predictions from './pages/Predictions';

function App() {
  return (
    <Routes>
      {/* Public Route */}
      <Route path="/" element={<Home />} />

      {/* Protected Dashboard Routes */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-project" element={<AddProject />} />
        <Route path="/predictions/:projectId" element={<Predictions />} />
        <Route path="/predictions" element={<Predictions />} />
      </Route>
    </Routes>
  );
}

export default App;

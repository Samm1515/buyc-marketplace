import ManageCars from './pages/ManageCars';
import Dashboard from './pages/Dashboard';
import AddCarPage from './pages/AddCarPage'; 
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/add-car" element={<AddCarPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/manage-cars" element={<ManageCars />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

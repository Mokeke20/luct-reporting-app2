 import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import LecturerDashboard from '../pages/LecturerDashboard';
import PRLDashboard from '../pages/PRLDashboard';
import PLDashboard from '../pages/PLDashboard';
import StudentDashboard from '../pages/StudentDashboard';

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/lecturer" element={<LecturerDashboard />} />
      <Route path="/prl" element={<PRLDashboard />} />
      <Route path="/pl" element={<PLDashboard />} />
      <Route path="/student" element={<StudentDashboard />} />
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import FormPage from './pages/FormPage';
import JobsPage from './pages/JobsPage';
import PricingPage from './pages/PricingPage';
import CompanyDashboard from './pages/CompanyDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/form" element={<FormPage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/company/dashboard" element={<CompanyDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}


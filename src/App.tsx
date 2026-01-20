import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { ApplicationDetail } from './pages/ApplicationDetail';
import { NewApplication } from './pages/NewApplication';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/applications/new" element={<NewApplication />} />
          <Route path="/applications" element={<Navigate to="/" replace />} />
          <Route path="/applications/:id" element={<ApplicationDetail />} />
          <Route path="/customers" element={<div className="p-8 text-center text-gray-500">Customers Module - Coming Soon</div>} />
          <Route path="/settings" element={<div className="p-8 text-center text-gray-500">Settings Module - Coming Soon</div>} />
          <Route path="*" element={<div className="p-8 text-center text-gray-500">Page not found</div>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

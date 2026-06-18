import React from 'react';
import './index.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import WorkshopPage from './pages/WorkshopPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<WorkshopPage />} />
      </Routes>
    </BrowserRouter>
  );
}

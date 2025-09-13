import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './context/AuthContext';
import { VotingProvider } from './context/VotingContext';
import LoginPage from './pages/LoginPage';
import VerificationPage from './pages/VerificationPage';
import VotingPage from './pages/VotingPage';

function App() {
  return (
    <Router>
      <AuthProvider>
        <VotingProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/verification" element={<VerificationPage />} />
            <Route path="/vote" element={<VotingPage />} />
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
          <ToastContainer position="top-right" autoClose={5000} />
        </VotingProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdsList from './pages/AdsList';
import AdDetails from './pages/AdDetails';
import CreateAd from './pages/CreateAd';
import Analytics from './pages/Analytics';
import ExploreAds from './pages/ExploreAds';
import SavedAds from './pages/SavedAds';
import PrivateRoute from './components/PrivateRoute';
import Layout from './components/Layout';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="explore" element={<ExploreAds />} />
            <Route path="saved" element={<SavedAds />} />
            <Route path="ads" element={<AdsList />} />
            <Route path="ads/:id" element={<AdDetails />} />
            <Route path="ads/create" element={<CreateAd />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import MockInterview from './pages/MockInterview';
import CodingArena from './pages/CodingArena';
import Library from './pages/Library';
import Analytics from './pages/Analytics';
import SavedItems from './pages/SavedItems';
import Login from './pages/Login';
import Chatbot from './components/Chatbot';
import { useLocation, Navigate } from 'react-router-dom';

import Profile from './pages/Profile';

function AppContent() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login';
  const user = localStorage.getItem('profile');

  return (
    <div className="app-wrapper">
      {!isAuthPage && <Navbar />}
      <main className="main-content">
        <Routes>
          <Route 
            path="/" 
            element={user ? <Home /> : <Navigate to="/login" />} 
          />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/mock-interview" element={<MockInterview />} />
          <Route path="/coding" element={<CodingArena />} />
          <Route path="/library" element={<Library />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/saved" element={<SavedItems />} />
        </Routes>
      </main>
      {!isAuthPage && <Chatbot />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

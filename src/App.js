import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box, CssBaseline } from '@mui/material';
import Header from './components/Dashboard/Header';
import Sidebar from './components/Dashboard/Sidebar';
import Dashboard from './pages/Dashboard';
import Members from './pages/Members';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';

function App() {
  return (
    <Router>
      <CssBaseline />
      <Box sx={{ display: 'flex' }}>
        <Sidebar />
        <Box component="main" sx={{ flexGrow: 1 }}>
          <Header />
          <Box sx={{ p: 3 }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/members" element={<Members />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/profile/:id" element={<Profile />} />
            </Routes>
          </Box>
        </Box>
      </Box>
    </Router>
  );
}

export default App;
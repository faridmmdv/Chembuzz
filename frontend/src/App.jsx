// src/App.jsx
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoadingAnimation from './Components/LoadingAnimation';
import Navbar from './Components/Navbar/Navbar';
import Home from './pages/Home/Home';
import Explore from './pages/Explore/Explore';
import About from  './pages/About/About'
import Shop from './pages/Shop/Shop';

const App = () => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LoadingAnimation onComplete={() => setLoading(false)} />}
      {!loading && (
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/login" element={<Navigate to="/explore" replace />} />
            <Route path="/register" element={<Navigate to="/explore" replace />} />
            <Route path="/profile" element={<Navigate to="/explore" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/update" element={<Navigate to="/explore" replace />} />
            <Route path="/competition" element={<Navigate to="/explore" replace />} />
            <Route path="/shop" element={<Shop />} />
          </Routes>
        </Router>
      )}
    </>
  );
};

export default App;


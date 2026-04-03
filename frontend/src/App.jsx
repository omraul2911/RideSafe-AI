import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import RideHistory from './pages/RideHistory';
import Analytics from './pages/Analytics';

const API_BASE = 'http://localhost:5000/api';

function App() {
  const [isRiding, setIsRiding] = useState(false);
  const [data, setData] = useState({
    score: 100,
    duration: 0,
    telemetry: { speed: 0, acceleration: 0, brakingForce: 0, leanAngle: 0 },
    events: [],
    history: []
  });
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    let interval;
    if (isRiding) {
      interval = setInterval(async () => {
        try {
          const res = await fetch(`${API_BASE}/ride-data`);
          const json = await res.json();
          if (json.isRiding) {
            setData(json);
          } else {
            setIsRiding(false);
          }
        } catch (err) {
          console.error("Polling error:", err);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRiding]);

  const toggleRide = async () => {
    try {
      if (isRiding) {
        const res = await fetch(`${API_BASE}/end-ride`, { method: 'POST' });
        const body = await res.json();
        setIsRiding(false);
        setSummary(body.summary);
      } else {
        const res = await fetch(`${API_BASE}/start-ride`, { method: 'POST' });
        const body = await res.json();
        setData(body.state);
        setIsRiding(true);
        setSummary(null);
      }
    } catch(err) {
      console.error("Failed to toggle ride:", err);
    }
  };

  const contextData = { isRiding, data, summary, setSummary, toggleRide };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout context={contextData} />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="ride-history" element={<RideHistory />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

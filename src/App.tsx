import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import { DemoUserProvider, useDemoUserContext } from './context/DemoUserProvider';
import DemoUserSelection from './components/DemoUserSelection';
import DemoUserProfile from './components/DemoUserProfile';

// Main layout for the app
const AppLayout: React.FC = () => {
  const { session } = useDemoUserContext();

  // If a session exists, show the profile, else show the selection screen
  return (
    <Routes>
      <Route
        path="/"
        element={
          session?.user
            ? <Navigate to="/profile" replace />
            : <DemoUserSelection />
        }
      />
      <Route
        path="/profile"
        element={
          session?.user
            ? <DemoUserProfile />
            : <Navigate to="/" replace />
        }
      />
      {/* Fallback route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

/**
 * App - Main application entry point.
 * Sets up routing and context providers.
 */
const App: React.FC = () => (
  <React.StrictMode>
    <DemoUserProvider>
      <Router>
        <AppLayout />
      </Router>
    </DemoUserProvider>
  </React.StrictMode>
);

export default App;
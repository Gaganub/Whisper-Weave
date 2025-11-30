import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext';
import { WalletProvider } from './context/WalletContext';
import { LoginPage } from './pages/LoginPage';
import { ProfilePage } from './pages/ProfilePage';
import { FeedPage } from './pages/FeedPage';
import { DefensePage } from './pages/DefensePage';
import { UsersPage } from './pages/UsersPage';
import { StoryWeave } from './components/StoryWeave';
import { Layout } from './components/Layout';

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

import { ThemeProvider } from './context/ThemeContext';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <ThemeProvider>
        <WalletProvider>
          <Router>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/feed" element={
                <PrivateRoute>
                  <FeedPage />
                </PrivateRoute>
              } />
              <Route path="/defense" element={
                <PrivateRoute>
                  <DefensePage />
                </PrivateRoute>
              } />
              <Route path="/profile" element={
                <PrivateRoute>
                  <ProfilePage />
                </PrivateRoute>
              } />
              <Route path="/users" element={
                <PrivateRoute>
                  <UsersPage />
                </PrivateRoute>
              } />
              <Route path="/stories" element={
                <PrivateRoute>
                  <Layout>
                    <StoryWeave />
                  </Layout>
                </PrivateRoute>
              } />
              <Route path="/" element={<Navigate to="/feed" />} />
            </Routes>
          </Router>
        </WalletProvider>
      </ThemeProvider>
    </AuthProvider>
  );
};

export default App;

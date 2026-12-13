import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { PageTransitionProvider } from './context/PageTransitionContext';
import { HomePage } from './pages/HomePage';
import { WebDevPage } from './pages/WebDevPage';
import { WritingsPage } from './pages/WritingsPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <PageTransitionProvider>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/web-development" element={<WebDevPage />} />
            <Route path="/web-development.html" element={<Navigate to="/web-development" replace />} />
            <Route path="/writings" element={<WritingsPage />} />
            <Route path="/writings.html" element={<Navigate to="/writings" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PageTransitionProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;

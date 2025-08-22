import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { SettingsProvider, useSettings } from './contexts/SettingsContext';
import useDocumentHead from './hooks/useDocumentHead';
import './i18n/config';

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CourseGrid from './components/CourseGrid';
import HowItWorks from './components/HowItWorks';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import LanguageSelectionModal from './components/LanguageSelectionModal';
import AdBlockDetector from './components/AdBlockDetector';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { settings, loading } = useSettings();
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem('i18nextLng');
    if (!savedLang) {
      setIsLangModalOpen(true);
    }
  }, []);

  useDocumentHead(
    settings?.seoSettings.metaTitle || 'CourseFlix AI',
    settings?.seoSettings.metaDescription || 'Premium courses unlocked for free.'
  );

  if (loading) {
    return <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">Loading...</div>;
  }

  return (
    <AdBlockDetector>
      <LanguageSelectionModal 
        isOpen={isLangModalOpen}
        onClose={() => setIsLangModalOpen(false)}
      />
      {children}
    </AdBlockDetector>
  );
};

const MainPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 font-poppins">
      <Header />
      <main>
        <HeroSection />
        <CourseGrid />
        <HowItWorks />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? <>{children}</> : <Navigate to="/admin/login" />;
};

function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <Router>
          <Routes>
            <Route 
              path="/" 
              element={
                <MainLayout>
                  <MainPage />
                </MainLayout>
              } 
            />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Router>
      </SettingsProvider>
    </AuthProvider>
  );
}

export default App;

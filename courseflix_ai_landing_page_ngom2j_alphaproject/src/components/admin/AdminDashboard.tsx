import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { BarChart3, Megaphone, Link, BookOpen, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import AdManagement from './AdManagement';
import CPAManagement from './CPAManagement';
import CourseManagement from './CourseManagement';
import WebsiteSettings from './WebsiteSettings';
import SimpleAnalyticsChart from './SimpleAnalyticsChart';

type ActiveTab = 'overview' | 'ads' | 'cpa' | 'courses' | 'settings';

const AdminDashboard: React.FC = () => {
  const { t } = useTranslation();
  const { logout, currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  const tabs = [
    { id: 'overview' as ActiveTab, label: t('dashboard'), icon: BarChart3 },
    { id: 'ads' as ActiveTab, label: t('manageAds'), icon: Megaphone },
    { id: 'cpa' as ActiveTab, label: t('manageCPA'), icon: Link },
    { id: 'courses' as ActiveTab, label: t('manageCourses'), icon: BookOpen },
    { id: 'settings' as ActiveTab, label: t('websiteSettings'), icon: Settings },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SimpleAnalyticsChart />
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Total Courses</h3>
              <p className="text-3xl font-bold text-electric-blue-400">1,247</p>
            </div>
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Active Users</h3>
              <p className="text-3xl font-bold text-green-400">52,891</p>
            </div>
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Active Ads</h3>
              <p className="text-3xl font-bold text-yellow-400">8</p>
            </div>
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">CPA Links</h3>
              <p className="text-3xl font-bold text-purple-400">15</p>
            </div>
          </div>
        );
      case 'ads':
        return <AdManagement />;
      case 'cpa':
        return <CPAManagement />;
      case 'courses':
        return <CourseManagement />;
      case 'settings':
        return <WebsiteSettings />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-gray-800 min-h-screen">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-white mb-2">Admin Panel</h1>
            <p className="text-gray-400 text-sm">Welcome, {currentUser?.email}</p>
          </div>
          
          <nav className="mt-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-3 px-6 py-3 text-left transition-colors ${
                  activeTab === tab.id
                    ? 'bg-electric-blue-500 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            ))}
            
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-6 py-3 text-left text-red-400 hover:bg-gray-700 transition-colors mt-6"
            >
              <LogOut className="h-5 w-5" />
              <span>{t('logout')}</span>
            </button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderTabContent()}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

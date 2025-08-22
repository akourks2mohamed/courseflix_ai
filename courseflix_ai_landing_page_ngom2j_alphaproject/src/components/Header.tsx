import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { BookOpen, Menu, X } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';

const Header: React.FC = () => {
  const { t } = useTranslation();
  const { settings } = useSettings();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navLinks = [
    { href: '#courses', label: t('courses') },
    { href: '#how-it-works', label: t('howItWorks') },
    { href: '#about', label: t('about') },
  ];

  const ctaButton = (
    <a href={settings?.mainCtaLink || '#courses'} className="w-full md:w-auto">
      <button className="bg-electric-blue-500 hover:bg-electric-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors w-full">
        {t('getStarted')}
      </button>
    </a>
  );

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="/" className="flex items-center space-x-3">
            <BookOpen className="h-8 w-8 text-electric-blue-500" />
            <span className="text-2xl font-bold text-white">{settings?.siteName || 'CourseFlix AI'}</span>
          </a>
          
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} className="text-gray-300 hover:text-electric-blue-400 transition-colors">{link.label}</a>
            ))}
            {ctaButton}
          </nav>

          <button 
            className="md:hidden text-gray-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <motion.div 
            className="md:hidden py-4 border-t border-gray-800"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map(link => (
                <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-electric-blue-400 transition-colors">{link.label}</a>
              ))}
              {ctaButton}
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;

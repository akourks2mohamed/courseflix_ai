import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Users, BookOpen } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';

const HeroSection: React.FC = () => {
  const { t } = useTranslation();
  const { settings } = useSettings();

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-16 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {settings?.heroTitle.split('. ')[0] || t('heroTitle')} <span className="gradient-text">{settings?.heroTitle.split('. ')[1] || t('startLearning')}</span>
              <br />
              <span className="text-3xl md:text-5xl lg:text-6xl">{settings?.heroSubtitle || t('heroSubtitle')}</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              {settings?.heroDescription || t('heroDescription')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-12"
          >
            <a href={settings?.mainCtaLink || '#courses'}>
              <button className="bg-electric-blue-500 hover:bg-electric-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-electric-blue-500/25 inline-flex items-center space-x-2">
                <span>{t('exploreCourses')}</span>
                <ArrowRight className="h-6 w-6" />
              </button>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col md:flex-row justify-center items-center space-y-6 md:space-y-0 md:space-x-12 text-gray-300"
          >
            <div className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-yellow-400 fill-current" />
              <span className="text-lg">4.9/5 {t('rating')}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-electric-blue-400" />
              <span className="text-lg">50K+ {t('students')}</span>
            </div>
            <div className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5 text-green-400" />
              <span className="text-lg">1000+ {t('courses')}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

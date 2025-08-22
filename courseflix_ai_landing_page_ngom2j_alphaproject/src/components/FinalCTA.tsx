import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';

const FinalCTA: React.FC = () => {
  const { t } = useTranslation();
  const { settings } = useSettings();

  return (
    <section className="py-20 bg-gradient-to-br from-electric-blue-600 via-electric-blue-500 to-electric-blue-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="mb-8">
            <Sparkles className="h-16 w-16 text-white mx-auto mb-6" />
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              {t('transformFuture')}
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              {t('transformDescription')}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <a href={settings?.mainCtaLink || '#courses'}>
              <button className="bg-white hover:bg-gray-100 text-electric-blue-600 px-12 py-6 rounded-2xl font-bold text-2xl transition-all transform hover:scale-105 shadow-2xl inline-flex items-center space-x-3">
                <span>{t('browseAllCourses')}</span>
                <ArrowRight className="h-8 w-8" />
              </button>
            </a>
            
            <div className="text-blue-100 text-lg">
              {t('noCreditCard')}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-3xl font-bold text-white mb-2">1000+</div>
              <div className="text-blue-100">{t('premiumCoursesCount')}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-3xl font-bold text-white mb-2">50K+</div>
              <div className="text-blue-100">{t('happyStudents')}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <div className="text-blue-100">{t('accessAvailable')}</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;

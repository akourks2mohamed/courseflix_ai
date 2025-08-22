import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, Shield, PlayCircle } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';

const HowItWorks: React.FC = () => {
  const { t } = useTranslation();
  const { settings } = useSettings();
  
  const steps = [
    {
      icon: Search,
      title: settings?.howItWorksStep1Title || t('chooseCourse'),
      description: settings?.howItWorksStep1Desc || t('chooseCourseDesc'),
      step: '1'
    },
    {
      icon: Shield,
      title: settings?.howItWorksStep2Title || t('verify'),
      description: settings?.howItWorksStep2Desc || t('verifyDesc'),
      step: '2'
    },
    {
      icon: PlayCircle,
      title: settings?.howItWorksStep3Title || t('startLearning'),
      description: settings?.howItWorksStep3Desc || t('startLearningDesc'),
      step: '3'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="gradient-text">{settings?.howItWorksTitle || t('howItWorks')}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {settings?.howItWorksSubtitle || 'Getting access to premium courses is easier than ever. Follow these simple steps.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center relative"
            >
              <div className="relative mb-8">
                <div className="w-20 h-20 bg-electric-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                  <step.icon className="h-10 w-10 text-white" />
                </div>
                <div className="absolute top-2 right-2 w-8 h-8 bg-electric-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm z-20">
                  {step.step}
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-electric-blue-500 to-electric-blue-300 transform translate-x-1/2"></div>
                )}
              </div>
              
              <h3 className="text-2xl font-semibold text-white mb-4">
                {step.title}
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gray-800 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              {settings?.howItWorksVerificationTitle || t('whyVerification')}
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              {settings?.howItWorksVerificationDesc || t('verificationExplanation')}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;

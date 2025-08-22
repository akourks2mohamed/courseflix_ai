import React from 'react';
import { useTranslation } from 'react-i18next';
import { BookOpen, Mail, Phone, MapPin } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import LanguageSwitcher from './LanguageSwitcher';

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const { settings } = useSettings();

  return (
    <footer id="about" className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <BookOpen className="h-8 w-8 text-electric-blue-500" />
              <span className="text-2xl font-bold text-white">{settings?.siteName || 'CourseFlix AI'}</span>
            </div>
            <p className="text-gray-300 text-lg leading-relaxed max-w-md">
              {settings?.footerDescription || t('footerDescription')}
            </p>
            <div className="mt-6 space-y-2">
              <div className="flex items-center space-x-2 text-gray-300">
                <Mail className="h-4 w-4" />
                <span>{settings?.contactEmail || 'support@courseflix.ai'}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Phone className="h-4 w-4" />
                <span>{settings?.contactPhone || '+1 (555) 123-4567'}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <MapPin className="h-4 w-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-2">
              <li><a href="#courses" className="text-gray-300 hover:text-electric-blue-400 transition-colors">{t('browseCourses')}</a></li>
              <li><a href="#how-it-works" className="text-gray-300 hover:text-electric-blue-400 transition-colors">{t('howItWorks')}</a></li>
              <li><a href="#" className="text-gray-300 hover:text-electric-blue-400 transition-colors">{t('verification')}</a></li>
              <li><a href="#" className="text-gray-300 hover:text-electric-blue-400 transition-colors">{t('successStories')}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">{t('support')}</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-electric-blue-400 transition-colors">{t('helpCenter')}</a></li>
              <li><a href="#" className="text-gray-300 hover:text-electric-blue-400 transition-colors">{t('privacyPolicy')}</a></li>
              <li><a href="#" className="text-gray-300 hover:text-electric-blue-400 transition-colors">{t('termsOfService')}</a></li>
              <li><a href="#" className="text-gray-300 hover:text-electric-blue-400 transition-colors">{t('contactUs')}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-center sm:text-left mb-4 sm:mb-0">
            © {new Date().getFullYear()} {settings?.siteName || 'CourseFlix AI'}. {t('allRightsReserved')}
          </p>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  );
};

export default Footer;

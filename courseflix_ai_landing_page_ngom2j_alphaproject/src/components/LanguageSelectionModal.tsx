import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';

interface LanguageSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LanguageSelectionModal: React.FC<LanguageSelectionModalProps> = ({ isOpen, onClose }) => {
  const { i18n } = useTranslation();

  const handleSelectLanguage = (lang: 'en' | 'ar') => {
    i18n.changeLanguage(lang);
    document.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('i18nextLng', lang);
    onClose();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="bg-gray-800 border border-gray-700 rounded-2xl p-8 max-w-lg w-full text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Globe className="h-16 w-16 text-electric-blue-500 mx-auto mb-6" />
        
        <h2 className="text-3xl font-bold text-white mb-4">Welcome! | !أهلاً بك</h2>
        
        <p className="text-gray-300 text-lg mb-8">
          Please select your preferred language.
          <br />
          .الرجاء اختيار لغتك المفضلة
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button
            onClick={() => handleSelectLanguage('en')}
            className="w-full sm:w-auto bg-electric-blue-500 hover:bg-electric-blue-600 text-white px-8 py-3 rounded-xl font-semibold text-lg transition-all transform hover:scale-105"
          >
            English
          </button>
          <button
            onClick={() => handleSelectLanguage('ar')}
            className="w-full sm:w-auto bg-gray-700 hover:bg-gray-600 text-white px-8 py-3 rounded-xl font-semibold text-lg transition-all transform hover:scale-105"
          >
            العربية
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LanguageSelectionModal;

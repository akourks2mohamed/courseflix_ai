import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

const AdBlockDetector: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t } = useTranslation();
  const [isAdBlockActive, setIsAdBlockActive] = useState(false);

  useEffect(() => {
    const checkAdBlock = () => {
      const bait = document.createElement('div');
      bait.innerHTML = '&nbsp;';
      bait.className = 'ad-banner'; // Common class targeted by ad-blockers
      bait.style.position = 'absolute';
      bait.style.width = '1px';
      bait.style.height = '1px';
      bait.style.left = '-9999px';
      document.body.appendChild(bait);

      // Use requestAnimationFrame to ensure the element is rendered
      requestAnimationFrame(() => {
        if (bait.offsetHeight === 0) {
          setIsAdBlockActive(true);
        }
        document.body.removeChild(bait);
      });
    };

    // Run the check after a short delay to let ad-blockers initialize
    const timeoutId = setTimeout(checkAdBlock, 1000);

    return () => clearTimeout(timeoutId);
  }, []);

  if (isAdBlockActive) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-gray-900/90 backdrop-blur-md z-[200] flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          className="bg-gray-800 border border-red-500/30 rounded-2xl p-8 max-w-lg w-full text-center shadow-2xl"
        >
          <ShieldAlert className="h-20 w-20 text-red-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">{t('adBlockDetected')}</h2>
          <p className="text-gray-300 text-lg mb-8">
            {t('adBlockMessage')}
          </p>
          <p className="text-gray-400 text-sm">
            {t('adBlockReason')}
          </p>
        </motion.div>
      </motion.div>
    );
  }

  return <>{children}</>;
};

export default AdBlockDetector;

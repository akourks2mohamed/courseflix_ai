import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { X, ShieldCheck, Copy, CheckCircle, ArrowRight } from 'lucide-react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase/config';

interface Course {
  id?: string;
  title: string;
  courseContentUrl?: string; // The secret link to the course
}

interface CPALink {
  id?: string;
  title: string;
  url: string;
  description: string;
}

interface CpaVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: Course | null;
}

const CpaVerificationModal: React.FC<CpaVerificationModalProps> = ({ isOpen, onClose, course }) => {
  const { t } = useTranslation();
  const [cpaLinks, setCpaLinks] = useState<CPALink[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [verificationState, setVerificationState] = useState<'pending' | 'verifying' | 'completed'>('pending');
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchActiveCpaLinks();
      // Reset state when modal opens
      setVerificationState('pending');
      setIsCopied(false);
    }
  }, [isOpen]);

  const fetchActiveCpaLinks = async () => {
    setIsLoading(true);
    try {
      const q = query(collection(db, 'cpaLinks'), where('isActive', '==', true));
      const querySnapshot = await getDocs(q);
      const linksData: CPALink[] = [];
      querySnapshot.forEach((doc) => {
        linksData.push({ id: doc.id, ...doc.data() } as CPALink);
      });
      setCpaLinks(linksData);
    } catch (error) {
      console.error("Error fetching CPA links: ", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCpaLinkClick = (url: string) => {
    window.open(url, '_blank');
    setVerificationState('verifying');
  };
  
  const handleManualVerification = () => {
    // In a real scenario, this would be handled by a server postback.
    // Here, we simulate it with a button click.
    setVerificationState('completed');
  };

  const handleCopy = () => {
    if (course?.courseContentUrl) {
      navigator.clipboard.writeText(course.courseContentUrl);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  if (!isOpen || !course) return null;

  const renderContent = () => {
    switch (verificationState) {
      case 'pending':
        return (
          <>
            <h2 className="text-2xl font-bold text-white mb-2">{t('unlockCourseTitle')} "{course.title}"</h2>
            <p className="text-gray-300 mb-6">{t('unlockCourseSubtitle')}</p>
            {isLoading ? (
              <p className="text-white">Loading offers...</p>
            ) : cpaLinks.length > 0 ? (
              <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                {cpaLinks.map(link => (
                  <motion.div
                    key={link.id}
                    whileHover={{ scale: 1.03 }}
                    className="bg-gray-700 rounded-lg p-4 cursor-pointer"
                    onClick={() => handleCpaLinkClick(link.url)}
                  >
                    <h3 className="font-semibold text-white">{link.title}</h3>
                    <p className="text-sm text-gray-400">{link.description}</p>
                    <div className="text-electric-blue-400 mt-2 inline-flex items-center space-x-1">
                      <span>{t('completeOffer')}</span>
                      <ArrowRight size={16} />
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-yellow-400">{t('noOffersAvailable')}</p>
            )}
          </>
        );
      case 'verifying':
        return (
          <>
            <ShieldCheck className="h-16 w-16 text-yellow-400 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-white mb-2">{t('verifyingOffer')}</h2>
            <p className="text-gray-300 mb-6">{t('verifyingOfferSubtitle')}</p>
            <button
              onClick={handleManualVerification}
              className="w-full bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl font-semibold text-lg transition-all transform hover:scale-105"
            >
              {t('iHaveCompleted')}
            </button>
            <p className="text-xs text-gray-500 mt-4">{t('postbackNotice')}</p>
          </>
        );
      case 'completed':
        return (
          <>
            <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-white mb-2">{t('courseUnlocked')}</h2>
            <p className="text-gray-300 mb-6">{t('courseUnlockedSubtitle')}</p>
            <div className="flex items-center space-x-2 bg-gray-900 rounded-lg p-3">
              <input
                type="text"
                readOnly
                value={course.courseContentUrl || 'No link available.'}
                className="bg-transparent text-white w-full outline-none"
              />
              <button
                onClick={handleCopy}
                className={`p-2 rounded-lg text-white ${isCopied ? 'bg-green-500' : 'bg-electric-blue-500 hover:bg-electric-blue-600'}`}
              >
                {isCopied ? <CheckCircle size={20} /> : <Copy size={20} />}
              </button>
            </div>
          </>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-gray-800 border border-gray-700 rounded-2xl p-8 max-w-lg w-full relative shadow-2xl"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <X size={24} />
        </button>
        {renderContent()}
      </motion.div>
    </motion.div>
  );
};

export default CpaVerificationModal;

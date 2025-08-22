import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Globe, Settings, Link as LinkIcon, Info, LayoutTemplate, BookCopy } from 'lucide-react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { WebsiteSettings as WebsiteSettingsInterface } from '../../contexts/SettingsContext';

const WebsiteSettings: React.FC = () => {
  const [settings, setSettings] = useState<Partial<WebsiteSettingsInterface>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const docRef = doc(db, 'settings', 'website');
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        setSettings(docSnap.data());
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    setSuccess(false);

    try {
      await setDoc(doc(db, 'settings', 'website'), settings, { merge: true });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string, nested?: keyof WebsiteSettingsInterface) => {
    if (nested) {
      setSettings(prev => ({
        ...prev,
        [nested]: {
          ...(prev[nested] as any),
          [field]: value
        }
      }));
    } else {
      setSettings(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const renderInput = (label: string, field: string, nested?: keyof WebsiteSettingsInterface, placeholder?: string, helpText?: string, type: string = 'text') => {
    const value = nested ? (settings[nested] as any)?.[field] : (settings as any)?.[field];
    return (
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
        <input
          type={type}
          value={value || ''}
          onChange={(e) => handleChange(field, e.target.value, nested)}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-electric-blue-500"
          placeholder={placeholder}
        />
        {helpText && <p className="mt-2 text-xs text-gray-400 flex items-center space-x-1"><Info size={12}/> <span>{helpText}</span></p>}
      </div>
    );
  };
  
  const renderTextarea = (label: string, field: string, nested?: keyof WebsiteSettingsInterface, placeholder?: string, helpText?: string) => {
    const value = nested ? (settings[nested] as any)?.[field] : (settings as any)[field];
    return (
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
        <textarea
          value={value || ''}
          onChange={(e) => handleChange(field, e.target.value, nested)}
          rows={4}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-electric-blue-500"
          placeholder={placeholder}
        />
        {helpText && <p className="mt-2 text-xs text-gray-400 flex items-center space-x-1"><Info size={12}/> <span>{helpText}</span></p>}
      </div>
    );
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-white">Website Settings</h2>
        <button
          onClick={handleSave}
          disabled={loading}
          className="bg-electric-blue-500 hover:bg-electric-blue-600 disabled:opacity-50 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2"
        >
          <Save className="h-5 w-5" />
          <span>{loading ? 'Saving...' : 'Save Changes'}</span>
        </button>
      </div>

      {success && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-green-500/20 border border-green-500/30 rounded-lg text-green-400"
        >
          Settings saved successfully!
        </motion.div>
      )}

      <div className="space-y-8">
        {/* General Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gray-800 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-6"><Settings className="h-6 w-6 text-electric-blue-400" /><h3 className="text-xl font-semibold text-white">General Settings</h3></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {renderInput('Site Name', 'siteName', undefined, 'CourseFlix AI', 'Appears in the header and browser tab.')}
            {renderInput('Tagline', 'tagline', undefined, 'Premium Courses, Unlocked for Free', 'A short, catchy phrase for your site.')}
            {renderInput('Contact Email', 'contactEmail', undefined, 'support@example.com', 'Public contact email shown in the footer.', 'email')}
            {renderInput('Contact Phone', 'contactPhone', undefined, '+1 234 567 890', 'Public contact phone shown in the footer.', 'tel')}
            {renderInput('Main CTA Link', 'mainCtaLink', undefined, '#courses', 'Destination for main "Explore Courses" buttons.')}
          </div>
        </motion.div>

        {/* Homepage Content */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-gray-800 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-6"><LayoutTemplate className="h-6 w-6 text-electric-blue-400" /><h3 className="text-xl font-semibold text-white">Homepage Content</h3></div>
          <div className="space-y-6">
            {renderInput('Hero Title', 'heroTitle', undefined, 'Stop Paying. Start Learning.', 'The main headline on the homepage.')}
            {renderInput('Hero Subtitle', 'heroSubtitle', undefined, 'Premium Courses, Unlocked for Free.', 'The secondary headline below the main one.')}
            {renderTextarea('Hero Description', 'heroDescription', undefined, 'The paragraph explaining your value proposition in the hero section.')}
            {renderTextarea('Footer Description', 'footerDescription', undefined, 'The short site description shown in the footer.')}
          </div>
        </motion.div>

        {/* Courses Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-gray-800 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-6"><BookCopy className="h-6 w-6 text-electric-blue-400" /><h3 className="text-xl font-semibold text-white">"Courses" Section</h3></div>
          <div className="space-y-6">
            {renderInput('Section Title', 'courseGridTitle', undefined, 'Premium Courses, Now Free')}
            {renderTextarea('Section Subtitle', 'courseGridSubtitle', undefined, 'Explore our extensive library...')}
          </div>
        </motion.div>

        {/* How It Works Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-gray-800 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-6"><LayoutTemplate className="h-6 w-6 text-electric-blue-400" /><h3 className="text-xl font-semibold text-white">"How It Works" Section</h3></div>
          <div className="space-y-6">
            {renderInput('Section Title', 'howItWorksTitle', undefined, 'How It Works')}
            {renderTextarea('Section Subtitle', 'howItWorksSubtitle', undefined, 'Getting access is easy...')}
            <hr className="border-gray-700"/>
            {renderInput('Step 1 Title', 'howItWorksStep1Title', undefined, 'Choose Course')}
            {renderTextarea('Step 1 Description', 'howItWorksStep1Desc', undefined, 'Browse our library...')}
             <hr className="border-gray-700"/>
            {renderInput('Step 2 Title', 'howItWorksStep2Title', undefined, 'Verify')}
            {renderTextarea('Step 2 Description', 'howItWorksStep2Desc', undefined, 'Complete our simple process...')}
             <hr className="border-gray-700"/>
            {renderInput('Step 3 Title', 'howItWorksStep3Title', undefined, 'Start Learning')}
            {renderTextarea('Step 3 Description', 'howItWorksStep3Desc', undefined, 'Access your course immediately...')}
             <hr className="border-gray-700"/>
            {renderInput('Verification Box Title', 'howItWorksVerificationTitle', undefined, 'Why Do We Need Verification?')}
            {renderTextarea('Verification Box Description', 'howItWorksVerificationDesc', undefined, 'We partner with creators...')}
          </div>
        </motion.div>
        
        {/* SEO Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-gray-800 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-white mb-6">SEO Settings</h3>
          <div className="space-y-6">
            {renderInput('Meta Title', 'metaTitle', 'seoSettings', undefined, 'The title shown in browser tabs and search engine results.')}
            {renderTextarea('Meta Description', 'metaDescription', 'seoSettings', 'A brief summary for search engines. Aim for ~160 characters.')}
            {renderInput('Keywords', 'keywords', 'seoSettings', 'online courses, free learning...', 'Comma-separated keywords for search engines.')}
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-gray-800 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-6"><LinkIcon className="h-6 w-6 text-electric-blue-400" /><h3 className="text-xl font-semibold text-white">Social Media Links</h3></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {renderInput('Facebook URL', 'facebook', 'socialLinks', 'https://facebook.com/...')}
            {renderInput('Twitter URL', 'twitter', 'socialLinks', 'https://twitter.com/...')}
            {renderInput('LinkedIn URL', 'linkedin', 'socialLinks', 'https://linkedin.com/...')}
            {renderInput('Instagram URL', 'instagram', 'socialLinks', 'https://instagram.com/...')}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default WebsiteSettings;

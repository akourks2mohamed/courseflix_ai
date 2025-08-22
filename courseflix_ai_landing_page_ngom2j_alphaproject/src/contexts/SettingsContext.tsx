import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

export interface WebsiteSettings {
  siteName: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  mainCtaLink: string;
  footerDescription: string;
  contactEmail: string;
  contactPhone: string;
  socialLinks: {
    facebook: string;
    twitter: string;
    linkedin: string;
    instagram: string;
  };
  seoSettings: {
    metaTitle: string;
    metaDescription: string;
    keywords: string;
  };
  // New fields for content control
  courseGridTitle: string;
  courseGridSubtitle: string;
  howItWorksTitle: string;
  howItWorksSubtitle: string;
  howItWorksStep1Title: string;
  howItWorksStep1Desc: string;
  howItWorksStep2Title: string;
  howItWorksStep2Desc: string;
  howItWorksStep3Title: string;
  howItWorksStep3Desc: string;
  howItWorksVerificationTitle: string;
  howItWorksVerificationDesc: string;
}

interface SettingsContextType {
  settings: WebsiteSettings | null;
  loading: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<WebsiteSettings | null>(null);
  const [loading, setLoading] = useState(true);

  const defaultSettings: WebsiteSettings = {
    siteName: 'CourseFlix AI',
    tagline: 'Premium Courses, Unlocked for Free',
    primaryColor: '#2563EB',
    secondaryColor: '#1D4ED8',
    heroTitle: 'Stop Paying. Start Learning.',
    heroSubtitle: 'Premium Courses, Unlocked for Free.',
    heroDescription: 'Access thousands of premium online courses from top instructors.',
    mainCtaLink: '#courses',
    footerDescription: 'Democratizing education by making premium courses accessible.',
    contactEmail: 'support@courseflix.ai',
    contactPhone: '+1 (555) 123-4567',
    socialLinks: { facebook: '', twitter: '', linkedin: '', instagram: '' },
    seoSettings: {
      metaTitle: 'CourseFlix AI - Premium Courses, Unlocked for Free',
      metaDescription: 'Access thousands of high-quality online courses completely free.',
      keywords: 'online courses, free courses, education'
    },
    courseGridTitle: 'Premium Courses, Now Free',
    courseGridSubtitle: 'Explore our extensive library of high-quality courses from industry experts.',
    howItWorksTitle: 'How It Works',
    howItWorksSubtitle: 'Getting access to premium courses is easier than ever. Follow these simple steps.',
    howItWorksStep1Title: 'Choose Course',
    howItWorksStep1Desc: 'Browse our extensive library and find the perfect course for your learning goals.',
    howItWorksStep2Title: 'Verify',
    howItWorksStep2Desc: "Complete our simple verification process to prove you're a genuine learner.",
    howItWorksStep3Title: 'Start Learning',
    howItWorksStep3Desc: 'Access your course immediately and start your learning journey with premium content.',
    howItWorksVerificationTitle: 'Why Do We Need Verification?',
    howItWorksVerificationDesc: 'We partner with course creators to make premium education accessible. Our simple verification helps us maintain quality and ensure courses reach genuine learners who will benefit most.',
  };

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docRef = doc(db, 'settings', 'website');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setSettings({ ...defaultSettings, ...docSnap.data() } as WebsiteSettings);
        } else {
          setSettings(defaultSettings);
        }
      } catch (error) {
        console.error("Error fetching settings: ", error);
        setSettings(defaultSettings);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, loading }}>
      {children}
    </SettingsContext.Provider>
  );
};

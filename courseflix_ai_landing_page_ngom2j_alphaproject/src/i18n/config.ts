import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Header
      "courses": "Courses",
      "howItWorks": "How It Works",
      "about": "About",
      "getStarted": "Get Started",
      "admin": "Admin",
      
      // Hero Section
      "heroTitle": "Stop Paying. Start Learning.",
      "heroSubtitle": "Premium Courses, Unlocked for Free.",
      "heroDescription": "Access thousands of premium online courses from top instructors. No subscriptions, no hidden fees. Just simple verification and unlimited learning.",
      "exploreCourses": "Explore Courses",
      "rating": "Rating",
      "students": "Students",
      
      // Course Grid
      "premiumCourses": "Premium Courses",
      "nowFree": "Now Free",
      "courseGridDescription": "Explore our extensive library of high-quality courses from industry experts",
      "viewAllCourses": "View All Courses",
      "free": "FREE",
      "getCourse": "Get Course",
      
      // How It Works
      "chooseCourse": "Choose Course",
      "chooseCourseDesc": "Browse our extensive library and find the perfect course for your learning goals.",
      "verify": "Verify",
      "verifyDesc": "Complete our simple verification process to prove you're a genuine learner.",
      "startLearning": "Start Learning",
      "startLearningDesc": "Access your course immediately and start your learning journey with premium content.",
      "whyVerification": "Why Do We Need Verification?",
      "verificationExplanation": "We partner with course creators to make premium education accessible. Our simple verification helps us maintain quality and ensure courses reach genuine learners who will benefit most.",
      
      // Final CTA
      "transformFuture": "Ready to Transform Your Future?",
      "transformDescription": "Join thousands of learners who have unlocked their potential with free access to premium courses. Your journey to mastery starts here.",
      "browseAllCourses": "Browse All Courses",
      "noCreditCard": "No credit card required • Instant access • 100% Free",
      "premiumCoursesCount": "Premium Courses",
      "happyStudents": "Happy Students",
      "accessAvailable": "Access Available",
      
      // Footer
      "footerDescription": "Democratizing education by making premium courses accessible to everyone. Learn from the best instructors without breaking the bank.",
      "quickLinks": "Quick Links",
      "browseCourses": "Browse Courses",
      "verification": "Verification",
      "successStories": "Success Stories",
      "support": "Support",
      "helpCenter": "Help Center",
      "privacyPolicy": "Privacy Policy",
      "termsOfService": "Terms of Service",
      "contactUs": "Contact Us",
      "allRightsReserved": "All rights reserved. | Making premium education accessible to all.",
      
      // Admin
      "adminLogin": "Admin Login",
      "email": "Email",
      "password": "Password",
      "login": "Login",
      "dashboard": "Dashboard",
      "logout": "Logout",
      "manageAds": "Manage Advertisements",
      "manageCPA": "Manage CPA Links", 
      "manageCourses": "Manage Courses",
      "websiteSettings": "Website Settings",
      "liveVisitorsToday": "Live Visitors Today",
      "visitors": "Visitors",

      // AdBlock Detector
      "adBlockDetected": "Ad-Blocker Detected",
      "adBlockMessage": "It looks like you're using an ad-blocker. To ensure our platform remains free and functional, please disable it for our site.",
      "adBlockReason": "Our verification system relies on components that may be blocked by ad-blockers.",

      // CPA Modal
      "unlockCourseTitle": "Unlock Course:",
      "unlockCourseSubtitle": "To get access, please complete one of the following offers. This helps us keep our courses free.",
      "completeOffer": "Complete Offer",
      "noOffersAvailable": "No verification offers are available at the moment. Please try again later.",
      "verifyingOffer": "Waiting for Verification",
      "verifyingOfferSubtitle": "Your browser has opened a new tab. Please complete the offer to unlock the course.",
      "iHaveCompleted": "I Have Completed The Offer",
      "postbackNotice": "This is a manual check. In a live environment, this would be verified automatically.",
      "courseUnlocked": "Course Unlocked!",
      "courseUnlockedSubtitle": "Thank you! You can now access the course content using the link below."
    }
  },
  ar: {
    translation: {
      // Header
      "courses": "الدورات",
      "howItWorks": "كيف يعمل",
      "about": "حول",
      "getStarted": "ابدأ الآن",
      "admin": "الإدارة",
      
      // Hero Section
      "heroTitle": "توقف عن الدفع. ابدأ التعلم.",
      "heroSubtitle": "دورات مميزة، مفتوحة مجاناً.",
      "heroDescription": "احصل على آلاف الدورات المميزة من أفضل المدربين. بدون اشتراكات، بدون رسوم خفية. فقط تحقق بسيط وتعلم غير محدود.",
      "exploreCourses": "استكشف الدورات",
      "rating": "التقييم",
      "students": "الطلاب",
      
      // Course Grid
      "premiumCourses": "الدورات المميزة",
      "nowFree": "مجانية الآن",
      "courseGridDescription": "استكشف مكتبتنا الواسعة من الدورات عالية الجودة من خبراء الصناعة",
      "viewAllCourses": "عرض جميع الدورات",
      "free": "مجاني",
      "getCourse": "احصل على الدورة",

      // How It Works
      "chooseCourse": "اختر الدورة",
      "chooseCourseDesc": "تصفح مكتبتنا الواسعة واعثر على الدورة المثالية لأهداف التعلم الخاصة بك.",
      "verify": "التحقق",
      "verifyDesc": "أكمل عملية التحقق البسيطة لإثبات أنك متعلم حقيقي.",
      "startLearning": "ابدأ التعلم",
      "startLearningDesc": "احصل على دورتك فوراً وابدأ رحلة التعلم مع المحتوى المميز.",
      "whyVerification": "لماذا نحتاج للتحقق؟",
      "verificationExplanation": "نتشارك مع منشئي الدورات لجعل التعليم المميز متاحاً. التحقق البسيط يساعدنا في الحفاظ على الجودة وضمان وصول الدورات للمتعلمين الحقيقيين.",
      
      // Final CTA
      "transformFuture": "مستعد لتحويل مستقبلك؟",
      "transformDescription": "انضم لآلاف المتعلمين الذين فتحوا إمكاناتهم مع الوصول المجاني للدورات المميزة. رحلتك نحو الإتقان تبدأ هنا.",
      "browseAllCourses": "تصفح جميع الدورات",
      "noCreditCard": "لا حاجة لبطاقة ائتمان • وصول فوري • مجاني 100%",
      "premiumCoursesCount": "دورة مميزة",
      "happyStudents": "طالب سعيد",
      "accessAvailable": "وصول متاح",
      
      // Footer
      "footerDescription": "جعل التعليم ديمقراطياً من خلال إتاحة الدورات المميزة للجميع. تعلم من أفضل المدربين دون كسر الميزانية.",
      "quickLinks": "روابط سريعة",
      "browseCourses": "تصفح الدورات",
      "verification": "التحقق",
      "successStories": "قصص النجاح",
      "support": "الدعم",
      "helpCenter": "مركز المساعدة",
      "privacyPolicy": "سياسة الخصوصية",
      "termsOfService": "شروط الخدمة",
      "contactUs": "اتصل بنا",
      "allRightsReserved": "جميع الحقوق محفوظة. | جعل التعليم المميز متاحاً للجميع.",
      
      // Admin
      "adminLogin": "دخول الإدارة",
      "email": "البريد الإلكتروني",
      "password": "كلمة المرور",
      "login": "دخول",
      "dashboard": "لوحة التحكم",
      "logout": "خروج",
      "manageAds": "إدارة الإعلانات",
      "manageCPA": "إدارة روابط CPA",
      "manageCourses": "إدارة الدورات",
      "websiteSettings": "إعدادات الموقع",
      "liveVisitorsToday": "الزوار المباشرون اليوم",
      "visitors": "الزوار",

      // AdBlock Detector
      "adBlockDetected": "تم اكتشاف مانع إعلانات",
      "adBlockMessage": "يبدو أنك تستخدم مانع إعلانات. لضمان بقاء منصتنا مجانية وعملية، يرجى تعطيله لموقعنا.",
      "adBlockReason": "يعتمد نظام التحقق لدينا على مكونات قد يتم حظرها بواسطة مانع الإعلانات.",

      // CPA Modal
      "unlockCourseTitle": "افتح الدورة:",
      "unlockCourseSubtitle": "للوصول، يرجى إكمال أحد العروض التالية. هذا يساعدنا في الحفاظ على دوراتنا مجانية.",
      "completeOffer": "أكمل العرض",
      "noOffersAvailable": "لا توجد عروض تحقق متاحة في الوقت الحالي. يرجى المحاولة مرة أخرى لاحقاً.",
      "verifyingOffer": "في انتظار التحقق",
      "verifyingOfferSubtitle": "فتح متصفحك علامة تبويب جديدة. يرجى إكمال العرض لفتح الدورة.",
      "iHaveCompleted": "لقد أكملت العرض",
      "postbackNotice": "هذا فحص يدوي. في بيئة حقيقية، سيتم التحقق من ذلك تلقائياً.",
      "courseUnlocked": "تم فتح الدورة!",
      "courseUnlockedSubtitle": "شكراً لك! يمكنك الآن الوصول إلى محتوى الدورة باستخدام الرابط أدناه."
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;

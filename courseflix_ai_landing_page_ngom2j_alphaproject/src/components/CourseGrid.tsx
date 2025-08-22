import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Clock, Users, Star } from 'lucide-react';
import { faker } from '@faker-js/faker';
import { useSettings } from '../contexts/SettingsContext';
import CpaVerificationModal from './CpaVerificationModal';

interface Course {
  id: string;
  title: string;
  instructor: string;
  duration: string;
  students: number;
  rating: number;
  thumbnail: string;
  category: string;
  price: string;
  courseContentUrl?: string;
}

const CourseGrid: React.FC = () => {
  const { t } = useTranslation();
  const { settings } = useSettings();
  const [isCpaModalOpen, setIsCpaModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const courses: Course[] = useMemo(() => {
    return Array.from({ length: 8 }, (_, index) => ({
      id: faker.string.uuid(),
      title: faker.helpers.arrayElement([
        'Complete React Development Bootcamp',
        'Advanced JavaScript Mastery',
        'Python for Data Science',
        'UI/UX Design Fundamentals',
        'Machine Learning with TensorFlow',
        'Full-Stack Web Development',
        'Digital Marketing Strategy',
        'Cybersecurity Essentials'
      ]),
      instructor: faker.person.fullName(),
      duration: `${faker.number.int({ min: 10, max: 50 })} hours`,
      students: faker.number.int({ min: 1000, max: 50000 }),
      rating: parseFloat(faker.number.float({ min: 4.0, max: 5.0 }).toFixed(1)),
      thumbnail: `https://picsum.photos/400/225?random=${index + 1}`,
      category: faker.helpers.arrayElement(['Programming', 'Design', 'Business', 'Technology']),
      price: `$${faker.number.int({ min: 99, max: 299 })}`,
      courseContentUrl: `https://example.com/course/${index + 1}-secret-link`
    }));
  }, []);

  const handleGetCourseClick = (course: Course) => {
    setSelectedCourse(course);
    setIsCpaModalOpen(true);
  };

  return (
    <>
      <CpaVerificationModal
        isOpen={isCpaModalOpen}
        onClose={() => setIsCpaModalOpen(false)}
        course={selectedCourse}
      />
      <section id="courses" className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              <span className="gradient-text">{settings?.courseGridTitle || t('premiumCourses') + ' ' + t('nowFree')}</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {settings?.courseGridSubtitle || t('courseGridDescription')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-900 rounded-xl overflow-hidden shadow-lg flex flex-col"
              >
                <div className="relative">
                  <img 
                    src={course.thumbnail} 
                    alt={course.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-electric-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {course.category}
                  </div>
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold line-through">
                    {course.price}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold text-white mb-2 line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-gray-400 mb-4">by {course.instructor}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-300 mb-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{course.students.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-white font-medium">{course.rating}</span>
                    </div>
                    <span className="text-2xl font-bold text-green-400">{t('free')}</span>
                  </div>

                  <div className="mt-auto">
                    <button 
                      onClick={() => handleGetCourseClick(course)}
                      className="w-full bg-electric-blue-500 hover:bg-electric-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                    >
                      {t('getCourse')}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button className="bg-electric-blue-500 hover:bg-electric-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all transform hover:scale-105">
              {t('viewAllCourses')}
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default CourseGrid;

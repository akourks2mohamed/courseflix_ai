import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const SimpleAnalyticsChart: React.FC = () => {
  const { t } = useTranslation();
  const [visitorData, setVisitorData] = useState<number[]>(
    Array.from({ length: 12 }, () => Math.floor(Math.random() * 20))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setVisitorData(prevData => {
        const newData = [...prevData];
        const randomIndex = Math.floor(Math.random() * newData.length);
        newData[randomIndex] += Math.floor(Math.random() * 5) + 1;
        return newData;
      });
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const maxValue = Math.max(...visitorData, 50); // Ensure a minimum height for the chart
  const labels = Array.from({ length: 12 }, (_, i) => `${i * 2}:00`);

  return (
    <div className="bg-gray-800 rounded-xl p-6 col-span-1 md:col-span-2 lg:col-span-4">
      <h3 className="text-lg font-semibold text-white mb-4">{t('liveVisitorsToday')}</h3>
      <div className="h-64 flex items-end justify-between space-x-2 border-b border-l border-gray-700 p-2">
        {visitorData.map((value, index) => (
          <div key={index} className="flex-1 flex flex-col items-center justify-end h-full">
            <motion.div
              className="w-full bg-electric-blue-500 rounded-t-md relative group"
              initial={{ height: 0 }}
              animate={{ height: `${(value / maxValue) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                {value}
              </div>
            </motion.div>
            <span className="text-xs text-gray-400 mt-2">{labels[index]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SimpleAnalyticsChart;

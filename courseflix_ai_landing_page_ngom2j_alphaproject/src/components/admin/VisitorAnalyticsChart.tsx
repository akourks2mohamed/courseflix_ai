import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import EChartsWrapper from './EChartsWrapper';

const VisitorAnalyticsChart: React.FC = () => {
  const { t } = useTranslation();
  const [chartData, setChartData] = useState({
    labels: Array.from({ length: 12 }, (_, i) => `${i * 2}:00`),
    values: Array(12).fill(0),
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setChartData(prevData => {
        const newValues = [...prevData.values];
        const randomIndex = Math.floor(Math.random() * newValues.length);
        newValues[randomIndex] += Math.floor(Math.random() * 5) + 1; // Add 1 to 5 new visitors
        return { ...prevData, values: newValues };
      });
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(31, 41, 55, 0.8)', // bg-gray-800
      borderColor: '#3B82F6', // electric-blue-400
      textStyle: {
        color: '#FFFFFF'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: chartData.labels,
      axisLine: {
        lineStyle: {
          color: '#4B5563' // gray-600
        }
      },
      axisLabel: {
        color: '#D1D5DB' // gray-300
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        lineStyle: {
          color: '#4B5563'
        }
      },
      axisLabel: {
        color: '#D1D5DB'
      },
      splitLine: {
        lineStyle: {
          color: '#374151' // gray-700
        }
      }
    },
    series: [
      {
        name: t('visitors'),
        type: 'line',
        stack: 'Total',
        smooth: true,
        data: chartData.values,
        itemStyle: {
          color: '#3B82F6'
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [{
                offset: 0, color: 'rgba(59, 130, 246, 0.5)' // electric-blue-400 with opacity
            }, {
                offset: 1, color: 'rgba(59, 130, 246, 0)'
            }]
          }
        }
      }
    ]
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6 col-span-1 md:col-span-2 lg:col-span-4">
      <h3 className="text-lg font-semibold text-white mb-4">{t('liveVisitorsToday')}</h3>
      <EChartsWrapper option={option} style={{ height: '300px' }} />
    </div>
  );
};

export default VisitorAnalyticsChart;

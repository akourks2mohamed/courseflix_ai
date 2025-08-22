import React, { useRef, useEffect } from 'react';
import * as echarts from 'echarts';
import { EChartsOption } from 'echarts';

interface EChartsWrapperProps {
  option: EChartsOption;
  style?: React.CSSProperties;
}

const EChartsWrapper: React.FC<EChartsWrapperProps> = ({ option, style }) => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let chartInstance: echarts.ECharts | null = null;
    if (chartRef.current) {
      // Initialize chart
      chartInstance = echarts.init(chartRef.current);
      chartInstance.setOption(option);
    }

    // Add resize listener
    const resizeChart = () => {
      chartInstance?.resize();
    };
    window.addEventListener('resize', resizeChart);

    // Cleanup on unmount
    return () => {
      chartInstance?.dispose();
      window.removeEventListener('resize', resizeChart);
    };
  }, [option]);

  return <div ref={chartRef} style={style || { width: '100%', height: '300px' }} />;
};

export default EChartsWrapper;

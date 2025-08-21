import React from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ChartOptions,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ChartCardProps {
  title: string;
  subtitle?: string;
  type: 'line' | 'bar';
  data: any;
  options?: ChartOptions<'line' | 'bar'>;
  height?: string;
  delay?: number;
}

const ChartCard: React.FC<ChartCardProps> = ({ 
  title,
  subtitle,
  type,
  data,
  options,
  height = '300px',
  delay = 0
}) => {
  const defaultOptions: ChartOptions<'line' | 'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        align: 'end' as const,
        labels: {
          boxWidth: 10,
          usePointStyle: true,
          pointStyle: 'circle',
          font: {
            size: 11,
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 45, 98, 0.8)',
        titleFont: {
          size: 13,
        },
        bodyFont: {
          size: 12,
        },
        padding: 10,
        cornerRadius: 6,
        displayColors: true,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 10,
          },
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          font: {
            size: 10,
          },
          callback: function(value) {
            if (typeof value === 'number') {
              return value.toLocaleString('fr-FR') + ' €';
            }
            return value;
          },
        },
        grid: {
          borderDash: [2, 2],
        },
      },
    },
  };

  const mergedOptions = { ...defaultOptions, ...options };

  return (
    <motion.div 
      className="bg-white p-5 rounded-xl shadow-md h-full flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ 
        boxShadow: "0 10px 30px -15px rgba(0, 0, 0, 0.2)",
        transition: { duration: 0.2 }
      }}
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-[#002D62]">{title}</h3>
        {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
      </div>
      
      <div className="flex-grow" style={{ height }}>
        {type === 'line' ? (
          <Line data={data} options={mergedOptions} />
        ) : (
          <Bar data={data} options={mergedOptions} />
        )}
      </div>
    </motion.div>
  );
};

export default ChartCard;

import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';

interface StatsCardProps {
  title: string;
  value: number;
  unit?: string;
  icon: React.ReactNode;
  change?: {
    value: number;
    isPositive: boolean;
  };
  color: string;
  delay?: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  unit = "", 
  icon, 
  change, 
  color,
  delay = 0 
}) => {
  return (
    <motion.div 
      className={`bg-white rounded-xl shadow-md p-5 border-l-4 ${color} h-full`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ 
        y: -5,
        boxShadow: "0 10px 30px -15px rgba(0, 0, 0, 0.3)",
        transition: { duration: 0.2 }
      }}
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
          <div className="flex items-baseline">
            <span className="text-2xl font-bold">
              <CountUp 
                end={value} 
                duration={2}
                separator=" "
                decimals={unit === '€' ? 2 : 0}
                decimal=","
                suffix={unit}
              />
            </span>
          </div>
          {change && (
            <div className={`flex items-center mt-2 text-sm ${change.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              <span className={`mr-1 ${change.isPositive ? 'rotate-0' : 'rotate-180'}`}>
                ▲
              </span>
              <span>{Math.abs(change.value)}% par rapport au mois dernier</span>
            </div>
          )}
        </div>
        <div className={`rounded-full p-3 bg-opacity-10 ${color.replace('border', 'bg')}`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;

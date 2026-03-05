'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color: 'blue' | 'green' | 'purple' | 'orange' | 'pink';
  delay?: number;
}

const colorClasses = {
  blue: {
    bg: 'from-blue-500 to-blue-600',
    shadow: 'shadow-blue-500/30',
    light: 'bg-blue-50 text-blue-600',
  },
  green: {
    bg: 'from-emerald-500 to-emerald-600',
    shadow: 'shadow-emerald-500/30',
    light: 'bg-emerald-50 text-emerald-600',
  },
  purple: {
    bg: 'from-purple-500 to-purple-600',
    shadow: 'shadow-purple-500/30',
    light: 'bg-purple-50 text-purple-600',
  },
  orange: {
    bg: 'from-orange-500 to-orange-600',
    shadow: 'shadow-orange-500/30',
    light: 'bg-orange-50 text-orange-600',
  },
  pink: {
    bg: 'from-pink-500 to-pink-600',
    shadow: 'shadow-pink-500/30',
    light: 'bg-pink-50 text-pink-600',
  },
};

export default function StatsCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  color,
  delay = 0,
}: StatsCardProps) {
  const colors = colorClasses[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4 }}
      className="relative bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg shadow-slate-200/50 border border-slate-100 overflow-hidden group"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-20 sm:w-32 h-20 sm:h-32 bg-gradient-to-br from-slate-100/50 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />

      <div className="relative flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-xs sm:text-sm font-medium text-slate-500 mb-1 truncate">{title}</p>
          <motion.h3
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: delay + 0.2 }}
            className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 mb-1"
          >
            {value}
          </motion.h3>
          {subtitle && (
            <p className="text-xs text-slate-400 truncate">{subtitle}</p>
          )}
          {trend && (
            <div className={`inline-flex items-center gap-1 mt-2 px-2 py-1 rounded-full text-xs font-medium ${
              trend.isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
            }`}>
              <svg
                className={`w-3 h-3 ${!trend.isPositive && 'rotate-180'}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              {trend.value}%
            </div>
          )}
        </div>
        <div className={`w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br ${colors.bg} ${colors.shadow} shadow-lg flex items-center justify-center flex-shrink-0`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
}

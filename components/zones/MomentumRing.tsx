'use client';

import { motion } from 'framer-motion';
import { useApp } from '@/lib/AppContext';

export default function MomentumRing() {
  const { state } = useApp();
  const { momentum, isRestDay } = state;

  // Calculate circle properties for progress ring
  const size = 200;
  const strokeWidth = 16;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (momentum / 100) * circumference;

  return (
    <div className="w-full flex flex-col items-center justify-center py-8 px-4">
      {/* Progress Ring */}
      <div className="relative">
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            className="stroke-gray-200"
            fill="none"
          />

          {/* Progress circle */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            className={
              isRestDay
                ? 'stroke-rest-gold'
                : momentum >= 60
                ? 'stroke-active-orange'
                : 'stroke-sleepy-blue'
            }
            initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
            animate={{
              strokeDasharray: circumference,
              strokeDashoffset: circumference - progress,
            }}
            transition={{
              duration: 1,
              ease: 'easeInOut',
            }}
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            key={momentum}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <div className="text-4xl font-bold text-gray-800">
              {Math.round(momentum)}%
            </div>
            <div className="text-sm text-gray-500 mt-1">
              {isRestDay ? 'Protected' : 'Momentum'}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Status message */}
      <motion.p
        key={`${momentum}-${isRestDay}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 text-center text-gray-600 max-w-xs"
      >
        {isRestDay
          ? "Your momentum is frozen while you rest"
          : momentum >= 80
          ? "Excellent momentum! Keep it up!"
          : momentum >= 60
          ? "Great progress! You're building momentum!"
          : momentum >= 40
          ? "Keep going! Small steps add up!"
          : "Remember, it takes 3-4 days to deplete momentum"}
      </motion.p>

      {/* Optional: Visual indicator for rest day */}
      {isRestDay && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mt-4 flex items-center gap-2 px-4 py-2 bg-rest-navy/10 rounded-full"
        >
          <div className="w-2 h-2 rounded-full bg-rest-gold animate-pulse" />
          <span className="text-sm text-rest-deepBlue font-medium">Rest Mode Active</span>
        </motion.div>
      )}
    </div>
  );
}

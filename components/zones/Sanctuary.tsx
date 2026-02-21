'use client';

import { motion } from 'framer-motion';
import { useApp } from '@/lib/AppContext';
import { getGreeting } from '@/lib/momentum/calculations';

export default function Sanctuary() {
  const { state } = useApp();
  const { sanctuaryState } = state;

  const greeting = getGreeting(sanctuaryState);

  return (
    <div className="w-full flex flex-col items-center justify-center py-12 px-4">
      {/* Greeting Text */}
      <motion.h1
        key={greeting}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl md:text-3xl font-semibold mb-8 text-center"
      >
        {greeting}
      </motion.h1>

      {/* Sanctuary Illustration */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-64 h-64 md:w-80 md:h-80"
      >
        {sanctuaryState === 'active' && <ActiveSun />}
        {sanctuaryState === 'sleepy' && <SleepySun />}
        {sanctuaryState === 'rest' && <RestMoon />}
      </motion.div>
    </div>
  );
}

// Active state - bright vibrant sun
function ActiveSun() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      {/* Sun rays */}
      {[...Array(8)].map((_, i) => (
        <motion.line
          key={i}
          x1="100"
          y1="100"
          x2="100"
          y2="20"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          className="text-active-orange"
          style={{
            transformOrigin: '100px 100px',
            transform: `rotate(${i * 45}deg)`,
          }}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.1,
          }}
        />
      ))}

      {/* Main sun circle */}
      <motion.circle
        cx="100"
        cy="100"
        r="50"
        className="fill-active-yellow"
        initial={{ scale: 0.95 }}
        animate={{ scale: [0.95, 1.05, 0.95] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ transformOrigin: '100px 100px' }}
      />

      {/* Inner glow */}
      <circle
        cx="100"
        cy="100"
        r="50"
        className="fill-active-yellow opacity-40"
        filter="blur(10px)"
      />
    </svg>
  );
}

// Sleepy state - dim, calm sun
function SleepySun() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      {/* Dim rays */}
      {[...Array(8)].map((_, i) => (
        <line
          key={i}
          x1="100"
          y1="100"
          x2="100"
          y2="30"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          className="text-sleepy-blue opacity-50"
          style={{
            transformOrigin: '100px 100px',
            transform: `rotate(${i * 45}deg)`,
          }}
        />
      ))}

      {/* Sleepy sun circle */}
      <circle
        cx="100"
        cy="100"
        r="45"
        className="fill-sleepy-purple opacity-80"
      />

      {/* Closed eyes */}
      <path
        d="M 80 95 Q 85 100, 90 95"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        className="text-sleepy-dark"
        strokeLinecap="round"
      />
      <path
        d="M 110 95 Q 115 100, 120 95"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        className="text-sleepy-dark"
        strokeLinecap="round"
      />

      {/* Small smile */}
      <path
        d="M 85 115 Q 100 120, 115 115"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        className="text-sleepy-dark"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Rest mode - cozy moon with stars
function RestMoon() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      {/* Background stars */}
      {[
        { cx: 30, cy: 40, delay: 0 },
        { cx: 170, cy: 50, delay: 0.3 },
        { cx: 40, cy: 160, delay: 0.6 },
        { cx: 160, cy: 140, delay: 0.9 },
        { cx: 80, cy: 30, delay: 1.2 },
        { cx: 150, cy: 170, delay: 1.5 },
      ].map((star, i) => (
        <motion.g key={i}>
          <motion.circle
            cx={star.cx}
            cy={star.cy}
            r="2"
            className="fill-rest-gold"
            initial={{ opacity: 0.3 }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: star.delay,
            }}
          />
        </motion.g>
      ))}

      {/* Crescent moon */}
      <motion.path
        d="M 120 50 A 50 50 0 1 0 120 150 A 35 35 0 1 1 120 50"
        className="fill-rest-white"
        initial={{ opacity: 0.9 }}
        animate={{ opacity: [0.9, 1, 0.9] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Moon glow */}
      <path
        d="M 120 50 A 50 50 0 1 0 120 150 A 35 35 0 1 1 120 50"
        className="fill-rest-gold opacity-20"
        filter="blur(15px)"
      />
    </svg>
  );
}

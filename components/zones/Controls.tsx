'use client';

import { motion } from 'framer-motion';
import { useApp } from '@/lib/AppContext';
import { getRestDayMessage } from '@/lib/momentum/calculations';

export default function Controls() {
  const { state, toggleRestDay, simulateDay, resetSimulation } = useApp();
  const { isRestDay, currentDay } = state;

  return (
    <div className="w-full max-w-md mx-auto py-8 px-4">
      {/* Rest Day Message */}
      {isRestDay && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-6 bg-rest-navy/10 rounded-2xl text-center"
        >
          <p className="text-rest-deepBlue font-medium text-lg">
            {getRestDayMessage()}
          </p>
        </motion.div>
      )}

      {/* Main Controls */}
      <div className="space-y-4">
        {/* Rest Day Button */}
        <motion.button
          onClick={toggleRestDay}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`
            w-full py-4 px-6 rounded-2xl font-semibold text-lg
            transition-all shadow-medium hover:shadow-glow
            ${
              isRestDay
                ? 'bg-rest-deepBlue text-white'
                : 'bg-gradient-to-r from-rest-gold to-active-orange text-white'
            }
          `}
        >
          {isRestDay ? 'Exit Rest Day' : 'Take a Rest Day'}
        </motion.button>

        {/* Simulate Next Day Button */}
        <motion.button
          onClick={simulateDay}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="
            w-full py-3 px-6 rounded-xl font-medium
            bg-white border-2 border-gray-200 text-gray-700
            hover:border-active-green hover:bg-active-green/5
            transition-all shadow-soft
          "
        >
          Simulate Next Day
        </motion.button>

        {/* Day Counter */}
        <div className="text-center text-sm text-gray-500 pt-2">
          Day {currentDay}
        </div>
      </div>

      {/* Developer Controls */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <p className="text-xs text-gray-400 text-center mb-3">Developer Tools</p>
        <motion.button
          onClick={resetSimulation}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="
            w-full py-2 px-4 rounded-lg text-sm font-medium
            bg-gray-100 text-gray-600 hover:bg-gray-200
            transition-all
          "
        >
          Reset Simulation
        </motion.button>
      </div>

      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 p-4 bg-blue-50 rounded-xl text-sm text-gray-600"
      >
        <p className="font-medium mb-2">How it works:</p>
        <ul className="space-y-1 text-xs">
          <li>✓ Complete tasks to build momentum (+20% for all tasks)</li>
          <li>✓ Rest Days freeze your momentum (no decay)</li>
          <li>✓ Missing a day only drops momentum by ~15%</li>
          <li>✓ Takes 3-4 days of inactivity to fully deplete</li>
        </ul>
      </motion.div>
    </div>
  );
}

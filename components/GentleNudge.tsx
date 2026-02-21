'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/lib/AppContext';

interface GentleNudgeProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GentleNudge({ isOpen, onClose }: GentleNudgeProps) {
  const { toggleRestDay } = useApp();
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      fetchNudge();
    }
  }, [isOpen]);

  const fetchNudge = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/gentle-nudge');
      const data = await response.json();
      setMessage(data.message || "You've been away for a bit. That's okay! Would you like to do one small thing today, or take a rest day?");
    } catch (error) {
      setMessage("You've been away for a bit. That's okay! Would you like to do one small thing today, or take a rest day?");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDoOneThing = () => {
    onClose();
    // Highlight first task (scroll to task list)
    const taskList = document.querySelector('[data-task-list]');
    if (taskList) {
      taskList.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleRestDay = () => {
    toggleRestDay();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Content */}
              <div className="text-center">
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="text-6xl mb-4"
                >
                  🌙
                </motion.div>

                {/* Title */}
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  Gentle Check-In
                </h2>

                {/* Message */}
                {isLoading ? (
                  <div className="py-8">
                    <div className="animate-pulse space-y-3">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
                      <div className="h-4 bg-gray-200 rounded w-full"></div>
                      <div className="h-4 bg-gray-200 rounded w-5/6 mx-auto"></div>
                    </div>
                  </div>
                ) : (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-gray-600 mb-8 leading-relaxed"
                  >
                    {message}
                  </motion.p>
                )}

                {/* Action Buttons */}
                <div className="space-y-3">
                  <motion.button
                    onClick={handleDoOneThing}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="
                      w-full py-3 px-6 rounded-xl font-semibold text-white
                      bg-gradient-to-r from-active-orange to-active-yellow
                      hover:shadow-glow transition-all
                    "
                  >
                    Do One Small Thing
                  </motion.button>

                  <motion.button
                    onClick={handleRestDay}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="
                      w-full py-3 px-6 rounded-xl font-medium
                      bg-rest-deepBlue/10 text-rest-deepBlue
                      hover:bg-rest-deepBlue/20 transition-all
                    "
                  >
                    Take a Rest Day
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DevToolsProps {
  onTriggerNudge: () => void;
  onTriggerEmail: () => void;
}

export default function DevTools({ onTriggerNudge, onTriggerEmail }: DevToolsProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          fixed bottom-4 right-4 w-12 h-12 rounded-full
          bg-gray-800 text-white shadow-lg
          flex items-center justify-center
          hover:bg-gray-700 transition-colors
          z-50
        "
        title="Developer Tools"
      >
        🛠️
      </button>

      {/* Dev Tools Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="
              fixed bottom-20 right-4
              bg-white rounded-2xl shadow-2xl
              p-6 w-80 z-50
              border-2 border-gray-200
            "
          >
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Developer Tools
            </h3>

            <div className="space-y-3">
              <button
                onClick={() => {
                  onTriggerNudge();
                  setIsOpen(false);
                }}
                className="
                  w-full py-2 px-4 rounded-lg text-sm font-medium
                  bg-blue-100 text-blue-700 hover:bg-blue-200
                  transition-all
                "
              >
                Trigger Gentle Nudge
              </button>

              <button
                onClick={() => {
                  onTriggerEmail();
                  setIsOpen(false);
                }}
                className="
                  w-full py-2 px-4 rounded-lg text-sm font-medium
                  bg-purple-100 text-purple-700 hover:bg-purple-200
                  transition-all
                "
              >
                Trigger Email Modal
              </button>

              <button
                onClick={() => {
                  localStorage.clear();
                  window.location.reload();
                }}
                className="
                  w-full py-2 px-4 rounded-lg text-sm font-medium
                  bg-red-100 text-red-700 hover:bg-red-200
                  transition-all
                "
              >
                Clear All Data & Reload
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-500">
              <p>Use these tools to test modal triggers without waiting.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

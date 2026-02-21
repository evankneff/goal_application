'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/lib/AppContext';

export default function TaskList() {
  const { state, toggleTask } = useApp();
  const { tasks, isRestDay } = state;

  if (isRestDay) {
    return (
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0.3 }}
        className="w-full max-w-md mx-auto py-8 px-4"
      >
        <div className="bg-rest-navy/5 rounded-2xl p-8 text-center">
          <p className="text-rest-deepBlue font-medium">
            Tasks are hidden during rest.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Take this time to recharge.
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto py-8 px-4">
      <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">
        Today's Tasks
      </h2>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {tasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: index * 0.1 }}
            >
              <label
                className={`
                  flex items-center gap-4 p-4 rounded-xl bg-white
                  shadow-soft hover:shadow-medium transition-all cursor-pointer
                  group
                  ${task.completed ? 'opacity-60' : 'opacity-100'}
                `}
              >
                {/* Custom Checkbox */}
                <div className="relative flex-shrink-0">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="sr-only"
                  />
                  <motion.div
                    className={`
                      w-6 h-6 rounded-lg border-2 flex items-center justify-center
                      transition-colors
                      ${
                        task.completed
                          ? 'bg-active-green border-active-green'
                          : 'bg-white border-gray-300 group-hover:border-active-green'
                      }
                    `}
                    whileTap={{ scale: 0.9 }}
                  >
                    {task.completed && (
                      <motion.svg
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-4 h-4 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </motion.svg>
                    )}
                  </motion.div>
                </div>

                {/* Task Text */}
                <span
                  className={`
                    text-lg transition-all
                    ${
                      task.completed
                        ? 'line-through text-gray-400'
                        : 'text-gray-700 group-hover:text-active-orange'
                    }
                  `}
                >
                  {task.text}
                </span>

                {/* Completion indicator */}
                {task.completed && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="ml-auto"
                  >
                    <span className="text-2xl">✨</span>
                  </motion.div>
                )}
              </label>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Progress indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 text-center text-sm text-gray-500"
      >
        {tasks.filter(t => t.completed).length} of {tasks.length} completed
      </motion.div>
    </div>
  );
}

import React from 'react';
import { motion } from 'motion/react';

interface TulipLoaderProps {
  label?: string;
  compact?: boolean;
}

export function TulipLoader({
  label = 'Flora está preparando uma resposta acolhedora...',
  compact = false,
}: TulipLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex ${compact ? 'flex-row items-center gap-3 py-1' : 'flex-col items-center justify-center gap-4 py-6'}`}
    >
      <div
        className={`relative flex items-center justify-center ${compact ? 'w-11 h-11' : 'w-20 h-20'}`}
        aria-hidden="true"
      >
        {/* Outer Breathing Aura */}
        <motion.span
          animate={{ scale: [0.9, 1.18, 0.9], opacity: [0.35, 0.75, 0.35] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full bg-light-primary-container/45 dark:bg-dark-primary/25"
        />

        {/* Inner Glow Ring */}
        <motion.span
          animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          className="absolute inset-2 rounded-full bg-baby-blue-soft dark:bg-dark-primary-container border border-light-primary-container/70 dark:border-dark-primary/40"
        />

        {/* Gently Swaying White Tulip */}
        <motion.svg
          animate={{ rotate: [-4, 4, -4], y: [0, -2, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`relative z-10 ${compact ? 'w-6 h-6' : 'w-11 h-11'}`}
        >
          <path
            d="M24 41V22"
            stroke="#2B6193"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M24 34C18.5 34 14.5 30.2 14.5 25.5C19.2 25.5 22.8 28.8 24 34Z"
            fill="#93C5FD"
          />
          <path
            d="M24 31C28.8 31 32.5 27.8 32.5 23.5C28.5 23.5 25.2 26.5 24 31Z"
            fill="#BAE6FD"
          />
          <path
            d="M24 22C17.5 22 13 17.4 13 11.2C13 9 13.7 7 14.8 5.5L20 10.5L24 4.8L28 10.5L33.2 5.5C34.3 7 35 9 35 11.2C35 17.4 30.5 22 24 22Z"
            fill="#FFFFFF"
            stroke="#2B6193"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        </motion.svg>
      </div>

      {label && (
        <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-center">
          {label}
        </span>
      )}
    </div>
  );
}

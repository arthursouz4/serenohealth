import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import type { MoodName } from '../types/flora';

export type FloraExpression =
  | 'calma'
  | 'feliz'
  | 'ansiosa'
  | 'triste'
  | 'cansada'
  | 'listening'
  | 'thinking'
  | 'breathing';

export function moodToExpression(mood: MoodName): FloraExpression {
  switch (mood) {
    case 'Feliz':
      return 'feliz';
    case 'Ansiosa':
      return 'ansiosa';
    case 'Triste':
      return 'triste';
    case 'Cansada':
      return 'cansada';
    case 'Calma':
    default:
      return 'calma';
  }
}

interface FloraCharacterProps {
  expression?: FloraExpression;
  breathingPhase?: 'Inspire' | 'Segure' | 'Expire' | null;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onPoke?: (() => void) | undefined;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-16 h-16',
  md: 'w-24 h-24',
  lg: 'w-32 h-32',
};

export function FloraCharacter({
  expression = 'calma',
  breathingPhase = null,
  size = 'md',
  interactive = false,
  onPoke,
}: FloraCharacterProps) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [hopCount, setHopCount] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 160);
    }, 3800);
    return () => window.clearInterval(interval);
  }, []);

  const handleTap = () => {
    setHopCount((c) => c + 1);
    onPoke?.();
  };

  const isPeacefulEyes =
    expression === 'breathing' || expression === 'cansada';
  const isHappyEyes = expression === 'feliz' || hopCount > 0;
  const isSadOrSoft = expression === 'triste' || expression === 'ansiosa';

  const earLeftRotate =
    expression === 'listening'
      ? -4
      : isSadOrSoft
        ? -16
        : expression === 'feliz'
          ? -6
          : -10;

  const earRightRotate =
    expression === 'listening'
      ? 4
      : isSadOrSoft
        ? 16
        : expression === 'feliz'
          ? 6
          : 10;

  const breathScale =
    breathingPhase === 'Inspire' || breathingPhase === 'Segure'
      ? 1.06
      : breathingPhase === 'Expire'
        ? 0.96
        : 1;

  const wrapperClass = `relative shrink-0 bg-transparent flex items-center justify-center ${SIZE_CLASSES[size]}`;

  const svgContent = (
    <motion.svg
      key={hopCount}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
      initial={hopCount > 0 ? { y: -6, scale: 1.04 } : false}
      animate={{
        y: breathingPhase === 'Inspire' ? -3 : [0, -2, 0],
        scale: breathScale,
      }}
      transition={
        breathingPhase
          ? { duration: 1.1, ease: 'easeInOut' }
          : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      <defs>
        <radialGradient id="floraFur" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#FDF8F0" />
          <stop offset="100%" stopColor="#EFE4D6" />
        </radialGradient>
        <linearGradient id="floraRibbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="60" cy="107" rx="28" ry="5" fill="#2B6193" opacity="0.12" />

      {/* Left Ear */}
      <motion.g
        style={{ originX: '42px', originY: '42px' }}
        animate={{
          rotate: [earLeftRotate, earLeftRotate - 4, earLeftRotate],
        }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ellipse
          cx="36"
          cy="32"
          rx="10"
          ry="22"
          fill="url(#floraFur)"
          stroke="#D6C7B8"
          strokeWidth="1.2"
        />
        <ellipse cx="36" cy="34" rx="5.5" ry="15" fill="#FAD4DC" opacity="0.85" />
      </motion.g>

      {/* Right Ear */}
      <motion.g
        style={{ originX: '78px', originY: '42px' }}
        animate={{
          rotate: [earRightRotate, earRightRotate + 4, earRightRotate],
        }}
        transition={{
          duration: 4.2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.3,
        }}
      >
        <ellipse
          cx="84"
          cy="32"
          rx="10"
          ry="22"
          fill="url(#floraFur)"
          stroke="#D6C7B8"
          strokeWidth="1.2"
        />
        <ellipse cx="84" cy="34" rx="5.5" ry="15" fill="#FAD4DC" opacity="0.85" />
      </motion.g>

      {/* Body */}
      <ellipse
        cx="60"
        cy="88"
        rx="24"
        ry="20"
        fill="url(#floraFur)"
        stroke="#D6C7B8"
        strokeWidth="1.2"
      />

      {/* Sky-blue Ribbon */}
      <path
        d="M42 75C48 79 72 79 78 75C76 80 71 82 60 82C49 82 44 80 42 75Z"
        fill="url(#floraRibbon)"
      />
      <path
        d="M60 80L51 75C49.5 74.2 48 75.5 48.5 77.5L50 82L60 80Z"
        fill="#60A5FA"
      />
      <path
        d="M60 80L69 75C70.5 74.2 72 75.5 71.5 77.5L70 82L60 80Z"
        fill="#60A5FA"
      />
      <circle cx="60" cy="80.5" r="3" fill="#2B6193" />

      {/* Head */}
      <ellipse
        cx="60"
        cy="54"
        rx="28"
        ry="24"
        fill="url(#floraFur)"
        stroke="#D6C7B8"
        strokeWidth="1.2"
      />

      {/* Rosy Cheeks */}
      <ellipse cx="41" cy="60" rx="5.5" ry="3.2" fill="#F9A8B8" opacity="0.65" />
      <ellipse cx="79" cy="60" rx="5.5" ry="3.2" fill="#F9A8B8" opacity="0.65" />

      {/* Eyes */}
      {isBlinking || isPeacefulEyes ? (
        <g stroke="#3F2E28" strokeWidth="2.2" strokeLinecap="round">
          <path d="M44 53C46 56 50 56 52 53" />
          <path d="M68 53C70 56 74 56 76 53" />
        </g>
      ) : isHappyEyes ? (
        <g stroke="#3F2E28" strokeWidth="2.3" strokeLinecap="round">
          <path d="M44 54C46 50.5 50 50.5 52 54" />
          <path d="M68 54C70 50.5 74 50.5 76 54" />
        </g>
      ) : (
        <g>
          <circle cx="48" cy="52" r="3.6" fill="#3F2E28" />
          <circle cx="49.2" cy="50.7" r="1.2" fill="#FFFFFF" />
          <circle cx="72" cy="52" r="3.6" fill="#3F2E28" />
          <circle cx="73.2" cy="50.7" r="1.2" fill="#FFFFFF" />
        </g>
      )}

      {/* Gentle Eyebrows when empathetic */}
      {isSadOrSoft && (
        <g stroke="#B89B8C" strokeWidth="1.6" strokeLinecap="round">
          <path d="M44 45.5L51 44" />
          <path d="M76 45.5L69 44" />
        </g>
      )}

      {/* Nose & Smile */}
      <ellipse cx="60" cy="57.5" rx="2.8" ry="2" fill="#F48FB1" />
      {expression === 'triste' ? (
        <path
          d="M56 62.5C58 61.2 62 61.2 64 62.5"
          stroke="#5C443B"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M55.5 61C57.5 63.5 60 63.2 60 61C60 63.2 62.5 63.5 64.5 61"
          stroke="#5C443B"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Left Paw */}
      <ellipse
        cx="46"
        cy="91"
        rx="6.5"
        ry="5"
        fill="url(#floraFur)"
        stroke="#D6C7B8"
        strokeWidth="1.1"
      />

      {/* Swaying White Tulip held in Right Paw */}
      <motion.g
        style={{ originX: '84px', originY: '88px' }}
        animate={{
          rotate:
            breathingPhase === 'Inspire'
              ? 6
              : breathingPhase === 'Expire'
                ? -4
                : [-3, 4, -3],
        }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M84 96L91 66"
          stroke="#5E9C76"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M86 85C81 82 79 77 82 74C85 77 86 81 86 85Z"
          fill="#86C59E"
        />
        <path
          d="M91 67C85 65 83 59 85.5 53.5C86.5 51.8 87.8 50.5 89 50L91.5 55L94.5 50.5L96 55.5L99.5 52C100.5 53.5 101 55.5 100.2 57.8C98.5 63.8 94.5 67.5 91 67Z"
          fill="#FFFFFF"
          stroke="#2B6193"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* Right Paw holding stem */}
      <ellipse
        cx="75"
        cy="90"
        rx="6.5"
        ry="5"
        fill="url(#floraFur)"
        stroke="#D6C7B8"
        strokeWidth="1.1"
      />
    </motion.svg>
  );

  if (interactive) {
    return (
      <motion.button
        type="button"
        onClick={handleTap}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Tocar na mascote Flora para interagir"
        className={`${wrapperClass} cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary`}
      >
        {svgContent}
      </motion.button>
    );
  }

  return <div className={wrapperClass}>{svgContent}</div>;
}

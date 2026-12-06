import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FloraCharacter, type FloraExpression } from './FloraCharacter';
import { Flora3DCanvas } from './Flora3DCanvas';
import { MaterialIcon } from './TulipVisuals';

interface FloraGuideAction {
  label: string;
  onClick: () => void;
  icon?: string;
}

interface FloraGuideCardProps {
  title: string;
  subtitle?: string;
  message: string;
  expression?: FloraExpression;
  onPokeFlora?: () => void;
  action?: FloraGuideAction | undefined;
  use3D?: boolean;
}

export function FloraGuideCard({
  title,
  subtitle,
  message,
  expression = 'calma',
  onPokeFlora,
  action,
  use3D = true,
}: FloraGuideCardProps) {
  return (
    <div className="w-full flex items-center gap-2 sm:gap-4">
      {use3D ? (
        <Flora3DCanvas
          expression={expression}
          size="md"
          interactive
          onPoke={onPokeFlora}
          ariaLabel={
            onPokeFlora
              ? 'Mascote Flora em 3D. Toque para ouvir outra mensagem'
              : 'Mascote Flora em 3D acompanhando você'
          }
        />
      ) : (
        <FloraCharacter
          expression={expression}
          size="md"
          interactive={Boolean(onPokeFlora)}
          onPoke={onPokeFlora}
        />
      )}

      <div className="flex-1 min-w-0 rounded-2xl rounded-tl-md bg-baby-blue-soft/90 dark:bg-dark-primary-container border border-light-primary-container dark:border-dark-primary/40 p-4 flex flex-col gap-1.5 sereno-card">
        <div className="flex items-center flex-wrap gap-1.5 font-label text-label-sm text-light-on-primary-container dark:text-dark-on-primary-container">
          <span className="font-bold">{title}</span>
          {subtitle && (
            <>
              <span aria-hidden="true">·</span>
              <span className="opacity-85">{subtitle}</span>
            </>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={message}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-body text-body-md text-light-on-primary-container dark:text-dark-on-primary-container text-pretty"
          >
            {message}
          </motion.p>
        </AnimatePresence>

        {action && (
          <div className="pt-0.5">
            <button
              type="button"
              onClick={action.onClick}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-tulip-white/90 dark:bg-dark-surface-container-lowest border border-light-primary-container/80 dark:border-dark-outline-variant text-light-primary dark:text-dark-primary font-label text-label-sm hover:bg-tulip-white dark:hover:bg-dark-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap"
            >
              <span>{action.label}</span>
              <MaterialIcon
                name={action.icon ?? 'arrow_forward'}
                className="text-[16px]"
              />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

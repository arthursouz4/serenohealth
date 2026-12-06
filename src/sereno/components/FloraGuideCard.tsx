import React from 'react';
import { motion } from 'motion/react';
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
    <div className="sereno-flora-guide w-full">
      <div className="sereno-flora-stage">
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
      </div>

      <div className="sereno-flora-speech flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span className="font-headline text-[15px] font-semibold text-light-on-primary-container dark:text-dark-on-primary-container">
            {title}
          </span>
          {subtitle && (
            <>
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-light-primary/50 dark:bg-dark-primary/50"
              />
              <span className="font-label text-[10px] font-medium text-light-on-primary-container/75 dark:text-dark-on-primary-container/75">
                {subtitle}
              </span>
            </>
          )}
        </div>

        <motion.p
          key={message}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="text-pretty font-body text-body-md leading-relaxed text-light-on-primary-container dark:text-dark-on-primary-container lg:text-[15px]"
        >
          {message}
        </motion.p>

        {action && (
          <div className="pt-1">
            <button
              type="button"
              onClick={action.onClick}
              className="sereno-flora-action group inline-flex min-h-[38px] items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 font-label text-[11px] font-semibold text-light-primary transition-all hover:gap-2.5 hover:bg-tulip-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:text-dark-primary dark:hover:bg-dark-surface-container"
            >
              <span>{action.label}</span>
              <MaterialIcon
                name={action.icon ?? 'arrow_forward'}
                className="text-[15px]"
              />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

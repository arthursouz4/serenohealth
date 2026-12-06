import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { VENT_STARTERS, generateFloraVentReply } from '../data/floraContent';
import type { TabId } from '../types/flora';
import type { FloraExpression } from './FloraCharacter';
import { Flora3DCanvas } from './Flora3DCanvas';
import { TulipLoader } from './TulipLoader';
import { MaterialIcon, TulipDivider, WhiteTulipEmblem } from './TulipVisuals';

interface DesabafoPrivacyBannerProps {
  expression?: FloraExpression;
  statusText?: string;
}

export function DesabafoPrivacyBanner({
  expression = 'calma',
  statusText = 'Aqui você pode falar tudo sem filtros ou julgamentos. Estou ouvindo com carinho.',
}: DesabafoPrivacyBannerProps) {
  return (
    <div className="sereno-flora-guide w-full">
      <div className="sereno-flora-stage">
        <Flora3DCanvas
          expression={expression}
          size="md"
          interactive
          ariaLabel="Mascote Flora em 3D acompanhando seu desabafo privado"
        />
      </div>

      <div className="sereno-flora-speech flex flex-col gap-2">
        <div className="flex items-center gap-1.5 text-light-on-primary-container dark:text-dark-on-primary-container">
          <MaterialIcon name="lock" filled className="text-[15px]" />
          <span className="font-headline text-[15px] font-semibold">Espaço 100% privado</span>
        </div>
        <p className="font-body text-body-md leading-relaxed text-light-on-primary-container dark:text-dark-on-primary-container text-pretty lg:text-[15px]">
          {statusText}
        </p>
      </div>
    </div>
  );
}

interface DesabafoScreenProps {
  onNavigateTab: (tab: TabId) => void;
  onTypingChange?: (isTyping: boolean) => void;
  onThinkingChange?: (isThinking: boolean) => void;
}

export function DesabafoScreen({
  onNavigateTab,
  onTypingChange,
  onThinkingChange,
}: DesabafoScreenProps) {
  const [ventText, setVentText] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [hasShared, setHasShared] = useState(false);
  const [floraReply, setFloraReply] = useState(
    'Você não precisa carregar tudo sozinha hoje. Quando estiver pronta, escreva o que sente ou apenas solte as palavras para aliviar a mente.'
  );
  const [replyVersion, setReplyVersion] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const handleTextChange = (value: string) => {
    setVentText(value);
    onTypingChange?.(value.trim().length > 0);
  };

  const handleUseStarter = (starterText: string) => {
    setVentText(starterText);
    onTypingChange?.(true);
    textareaRef.current?.focus();
  };

  const handleShareWithFlora = () => {
    const trimmed = ventText.trim();
    if (!trimmed) {
      setFloraReply(
        'Tudo bem se as palavras ainda não vieram. Estou aqui com você no silêncio também.'
      );
      setReplyVersion((v) => v + 1);
      return;
    }

    setIsThinking(true);
    onThinkingChange?.(true);
    onTypingChange?.(false);
    setVentText('');

    window.setTimeout(() => {
      setFloraReply(generateFloraVentReply(trimmed));
      setHasShared(true);
      setIsThinking(false);
      onThinkingChange?.(false);
      setReplyVersion((v) => v + 1);
    }, 680);
  };

  const handleReleaseAndClear = () => {
    setVentText('');
    onTypingChange?.(false);
    setFloraReply(
      'Suas palavras foram acolhidas e liberadas ao vento. Que o seu peito fique um pouco mais leve agora.'
    );
    setHasShared(true);
    setReplyVersion((v) => v + 1);
  };

  return (
    <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6">
      <div className="flex flex-col gap-6 lg:col-span-7">
        {/* Quick Starter Chips */}
        <section
          aria-labelledby="starters-heading"
          className="flex flex-col gap-2.5"
        >
          <h2
            id="starters-heading"
            className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            Quer uma ajuda para começar?
          </h2>
          <div className="flex flex-wrap gap-2">
            {VENT_STARTERS.map((item) => (
              <motion.button
                key={item.label}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => handleUseStarter(item.starterText)}
                className="sereno-chip inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full bg-light-surface-container-lowest/85 dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-lg transition-colors duration-150 hover:bg-baby-blue-soft dark:hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0"
              >
                <span>{item.label}</span>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Main Venting Card */}
        <section aria-labelledby="vent-heading">
          <article className="w-full rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-4 sereno-card">
            <header className="flex items-center justify-between gap-2">
              <h2
                id="vent-heading"
                className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
              >
                Coloque para fora
              </h2>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Sigilo total
              </span>
            </header>

            <div>
              <label htmlFor="vent-textarea" className="sr-only">
                Escreva seu desabafo
              </label>
              <textarea
                ref={textareaRef}
                id="vent-textarea"
                rows={5}
                value={ventText}
                onChange={(e) => handleTextChange(e.target.value)}
                placeholder="O que está pesando no seu coração agora? Escreva livremente..."
                className="sereno-input w-full min-h-[156px] px-4 py-3.5 rounded-[20px] bg-light-surface-container-low/75 dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-lg text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/85 dark:placeholder:text-dark-on-surface-variant resize-none transition-colors focus:outline-none focus:border-light-primary focus:bg-light-surface-container-lowest dark:focus:bg-dark-surface-container-low"
              />
            </div>

            <footer className="flex flex-col gap-2.5 pt-1">
              <motion.button
                type="button"
                whileTap={{ scale: 0.985 }}
                disabled={isThinking}
                onClick={handleShareWithFlora}
                className="sereno-primary-action w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 rounded-[18px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-opacity duration-150 hover:opacity-92 disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <MaterialIcon name="favorite" className="text-[19px]" />
                <span>Compartilhar com a Flora</span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.985 }}
                disabled={isThinking}
                onClick={handleReleaseAndClear}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-2xl bg-baby-blue-soft dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg transition-colors duration-150 hover:bg-light-primary-container/60 dark:hover:bg-dark-primary-container/80 disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <MaterialIcon name="air" className="text-[20px]" />
                <span>Soltar e apagar agora</span>
              </motion.button>
            </footer>
          </article>
        </section>
      </div>

      <div className="lg:hidden">
        <TulipDivider />
      </div>

      {/* Flora's Warm Reply with Themed Tulip Loader */}
      <section aria-labelledby="flora-reply-heading" className="lg:col-span-5">
        <article className="w-full rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-3.5 sereno-card">
          <header className="flex items-center gap-2.5">
            <span
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-baby-blue-soft dark:bg-dark-primary-container text-light-primary dark:text-dark-primary shrink-0"
              aria-hidden="true"
            >
              <WhiteTulipEmblem size={18} />
            </span>
            <h2
              id="flora-reply-heading"
              className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
            >
              Acolhimento da Flora
            </h2>
          </header>

          <AnimatePresence mode="wait">
            {isThinking ? (
              <motion.div
                key="flora-thinking"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <TulipLoader
                  compact
                  label="Flora está acolhendo suas palavras..."
                />
              </motion.div>
            ) : (
              <motion.div
                key={replyVersion}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-3"
              >
                <p
                  aria-live="polite"
                  className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty leading-relaxed"
                >
                  {floraReply}
                </p>

                {hasShared && (
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigateTab('autocuidados')}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-baby-blue-soft dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <span>Fazer pausa de respiração</span>
                      <MaterialIcon name="arrow_forward" className="text-[16px]" />
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </article>
      </section>
    </div>
  );
}

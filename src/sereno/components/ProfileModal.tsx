import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MaterialIcon, WhiteTulipEmblem } from './TulipVisuals';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  onUpdateName: (name: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  largeText: boolean;
  onToggleLargeText: () => void;
  reduceMotion: boolean;
  onToggleReduceMotion: () => void;
  journalCount: number;
  habitsCompletedCount: number;
  habitsTotalCount: number;
  bookmarksCount: number;
  breathingCount: number;
  onResetData: () => void;
}

export function ProfileModal({
  isOpen,
  onClose,
  userName,
  onUpdateName,
  darkMode,
  onToggleDarkMode,
  largeText,
  onToggleLargeText,
  reduceMotion,
  onToggleReduceMotion,
  journalCount,
  habitsCompletedCount,
  habitsTotalCount,
  bookmarksCount,
  breathingCount,
  onResetData,
}: ProfileModalProps) {
  const [nameInput, setNameInput] = useState(userName);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setNameInput(userName);
  }, [userName, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateName(nameInput);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-5 max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-baby-blue-soft dark:bg-dark-primary-container border border-light-primary-container dark:border-dark-outline-variant text-light-primary dark:text-dark-primary shrink-0"
                  aria-hidden="true"
                >
                  <WhiteTulipEmblem size={22} />
                </span>
                <div>
                  <h2
                    id="profile-modal-title"
                    className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
                  >
                    Seu espaço no Sereno
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Acessibilidade, tema e resumo
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar perfil"
                className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-baby-blue-soft dark:hover:bg-dark-primary-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <MaterialIcon name="close" className="text-[20px]" />
              </button>
            </div>

            {/* Summary Metrics Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container p-3.5 flex flex-col gap-0.5">
                <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                  {journalCount}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Registros no diário
                </span>
              </div>
              <div className="rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container p-3.5 flex flex-col gap-0.5">
                <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                  {habitsCompletedCount}/{habitsTotalCount}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Hábitos hoje
                </span>
              </div>
              <div className="rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container p-3.5 flex flex-col gap-0.5">
                <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                  {breathingCount}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Pausas de respiração
                </span>
              </div>
              <div className="rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container p-3.5 flex flex-col gap-0.5">
                <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                  {bookmarksCount}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Guias salvos
                </span>
              </div>
            </div>

            {/* Edit Name */}
            <form onSubmit={handleSaveName} className="flex flex-col gap-2">
              <label
                htmlFor="profile-name-input"
                className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                Como você gostaria de ser chamada?
              </label>
              <div className="flex gap-2">
                <input
                  id="profile-name-input"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  maxLength={32}
                  className="flex-1 min-h-[48px] px-4 py-2.5 rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-lg text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-baby-blue-soft"
                />
                <button
                  type="submit"
                  className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  Salvar
                </button>
              </div>
              {savedNotice && (
                <span
                  role="status"
                  className="font-label text-label-sm text-light-primary dark:text-dark-primary"
                >
                  Nome atualizado com carinho.
                </span>
              )}
            </form>

            {/* Accessibility & Theme Controls */}
            <div className="flex flex-col gap-2.5">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Conforto visual e acessibilidade
              </span>

              {/* Theme Switch */}
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <MaterialIcon
                    name={darkMode ? 'dark_mode' : 'light_mode'}
                    className="text-[22px] text-light-primary dark:text-dark-primary shrink-0"
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      Tema visual
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {darkMode ? 'Modo noturno ativo' : 'Modo claro ativo'}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={darkMode}
                  onClick={onToggleDarkMode}
                  className="min-h-[44px] px-4 py-2 rounded-2xl bg-baby-blue-soft dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  {darkMode ? 'Usar claro' : 'Usar escuro'}
                </button>
              </div>

              {/* Large Text Switch */}
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <MaterialIcon
                    name="text_fields"
                    className="text-[22px] text-light-primary dark:text-dark-primary shrink-0"
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      Letras ampliadas
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Facilita a leitura em qualquer tela
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={largeText}
                  onClick={onToggleLargeText}
                  className={`min-h-[44px] px-4 py-2 rounded-2xl font-label text-label-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    largeText
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'bg-baby-blue-soft dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                  }`}
                >
                  {largeText ? 'Ampliado' : 'Padrão'}
                </button>
              </div>

              {/* Reduce Motion Switch */}
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <MaterialIcon
                    name="motion_photos_paused"
                    className="text-[22px] text-light-primary dark:text-dark-primary shrink-0"
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      Animações suaves
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Reduzir movimento das transições
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={reduceMotion}
                  onClick={onToggleReduceMotion}
                  className={`min-h-[44px] px-4 py-2 rounded-2xl font-label text-label-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    reduceMotion
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'bg-baby-blue-soft dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                  }`}
                >
                  {reduceMotion ? 'Reduzidas' : 'Ativas'}
                </button>
              </div>
            </div>

            {/* Reset Data */}
            <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant/60 dark:border-dark-outline-variant">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Dados salvos apenas no seu aparelho
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetData();
                  setNameInput('Clara');
                }}
                className="min-h-[44px] px-3 py-2 rounded-xl text-light-error dark:text-dark-error font-label text-label-sm hover:bg-light-error-container/40 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                Restaurar padrão
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

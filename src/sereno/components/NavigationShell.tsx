import React from 'react';
import { motion } from 'motion/react';
import type { MoodName, TabId } from '../types/flora';
import { MaterialIcon, WhiteTulipEmblem } from './TulipVisuals';

export interface NavItem {
  id: TabId;
  label: string;
  icon: string;
  subtitle: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'diario',
    label: 'Diário',
    icon: 'book_2',
    subtitle: 'Emoções e reflexões',
  },
  {
    id: 'autocuidados',
    label: 'Auto-cuidados',
    icon: 'self_improvement',
    subtitle: 'Respiração e hábitos',
  },
  {
    id: 'conteudo',
    label: 'Conteúdo',
    icon: 'menu_book',
    subtitle: 'Guias educativos',
  },
  {
    id: 'desabafo',
    label: 'Desabafo',
    icon: 'forum',
    subtitle: 'Espaço seguro',
  },
];

interface AppShellProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  pageTitle: string;
  dateLabel: string;
  userName: string;
  currentMood: MoodName;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  largeText: boolean;
  onToggleLargeText: () => void;
  onOpenProfile: () => void;
  headerExtra?: React.ReactNode;
  children: React.ReactNode;
}

export function AppShell({
  activeTab,
  onSelectTab,
  pageTitle,
  dateLabel,
  userName,
  currentMood,
  darkMode,
  onToggleDarkMode,
  largeText,
  onToggleLargeText,
  onOpenProfile,
  headerExtra,
  children,
}: AppShellProps) {
  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = NAV_ITEMS[(index + 1) % NAV_ITEMS.length]!;
      onSelectTab(next.id);
      document.getElementById(`tab-${next.id}`)?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev =
        NAV_ITEMS[(index - 1 + NAV_ITEMS.length) % NAV_ITEMS.length]!;
      onSelectTab(prev.id);
      document.getElementById(`tab-${prev.id}`)?.focus();
    }
  };

  return (
    <div className="min-h-screen w-full bg-light-surface dark:bg-dark-surface sereno-canvas-bg text-light-on-surface dark:text-dark-on-surface transition-colors duration-200">
      {/* Accessible Skip Link */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-light-primary focus:text-light-on-primary focus:font-label focus:text-label-lg focus:shadow-lg"
      >
        Ir para o conteúdo principal
      </a>

      <div className="mx-auto w-full max-w-md lg:max-w-6xl min-h-screen flex flex-col lg:flex-row lg:gap-8 lg:px-8 lg:py-8">
        {/* Desktop Sidebar Navigation Rail */}
        <aside
          aria-label="Menu principal"
          className="hidden lg:flex lg:flex-col lg:justify-between lg:w-76 lg:shrink-0 lg:sticky lg:top-8 lg:h-[calc(100vh-4rem)] rounded-3xl bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-xl border border-light-outline-variant/80 dark:border-dark-outline-variant p-6 sereno-card"
        >
          <div className="flex flex-col gap-6">
            {/* Brand Zone */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-baby-blue-soft dark:bg-dark-primary-container border border-light-primary-container dark:border-dark-outline-variant text-light-primary dark:text-dark-primary shrink-0"
                  aria-hidden="true"
                >
                  <WhiteTulipEmblem size={22} />
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap tracking-tight">
                    Sereno
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    Bem-estar emocional
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onToggleDarkMode}
                aria-label={
                  darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'
                }
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary hover:bg-baby-blue-soft/60 dark:hover:bg-dark-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <MaterialIcon
                  name={darkMode ? 'light_mode' : 'dark_mode'}
                  className="text-[19px]"
                />
              </button>
            </div>

            {/* Navigation Links */}
            <nav
              aria-label="Seções do aplicativo"
              className="flex flex-col gap-1.5"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectTab(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative w-full flex items-center gap-3.5 min-h-[54px] px-4 py-3 rounded-2xl text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                      isActive
                        ? 'text-light-on-primary-container dark:text-dark-on-primary-container'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low/80 dark:hover:bg-dark-surface-container'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="desktop-nav-active"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-2xl bg-baby-blue-soft dark:bg-dark-primary-container border border-light-primary-container dark:border-dark-primary/40"
                        aria-hidden="true"
                      />
                    )}
                    <MaterialIcon
                      name={item.icon}
                      filled={isActive}
                      className="relative z-10 text-[22px] shrink-0"
                    />
                    <div className="relative z-10 flex flex-col min-w-0">
                      <span className="font-label text-label-lg whitespace-nowrap">
                        {item.label}
                      </span>
                      <span className="font-body text-[12px] opacity-80 truncate">
                        {item.subtitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </nav>

            {/* Sereno White-Tulip Mood Status in Sidebar */}
            <div className="rounded-2xl bg-light-surface-container-low/80 dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant p-3.5 flex items-center gap-3">
              <span
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-baby-blue-soft dark:bg-dark-primary-container border border-light-primary-container dark:border-dark-outline-variant text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              >
                <WhiteTulipEmblem size={20} />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Flora acompanha você
                </span>
                <span className="font-title text-title-md text-light-primary dark:text-dark-primary truncate">
                  Hoje: {currentMood}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={onToggleLargeText}
              aria-pressed={largeText}
              className="w-full flex items-center justify-between gap-3 min-h-[44px] px-4 py-2.5 rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-baby-blue-soft/60 dark:hover:bg-dark-surface-container-high transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="flex items-center gap-2.5 font-label text-label-sm">
                <MaterialIcon name="text_fields" className="text-[18px]" />
                <span>Texto ampliado</span>
              </span>
              <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                {largeText ? 'Ativo' : 'Padrão'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenProfile}
              className="w-full flex items-center justify-between gap-3 min-h-[54px] px-4 py-3 rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-baby-blue-soft dark:hover:bg-dark-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary shrink-0">
                  <MaterialIcon name="person" className="text-[20px]" />
                </span>
                <div className="flex flex-col text-left min-w-0">
                  <span className="font-label text-label-lg truncate">
                    {userName}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap">
                    Perfil e conforto
                  </span>
                </div>
              </div>
              <MaterialIcon
                name="chevron_right"
                className="text-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
              />
            </button>
          </div>
        </aside>

        {/* Main Content Column */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Header */}
          <header className="px-page-margin lg:px-0 pt-6 lg:pt-0 pb-5 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-baby-blue-soft dark:bg-dark-primary-container border border-light-primary-container dark:border-dark-outline-variant text-light-primary dark:text-dark-primary shrink-0"
                  aria-hidden="true"
                >
                  <WhiteTulipEmblem size={20} />
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {dateLabel}
                  </span>
                  <h1 className="font-headline text-headline-md lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance tracking-tight">
                    {pageTitle}
                  </h1>
                </div>
              </div>

              <div className="flex items-center gap-2 lg:hidden">
                <button
                  type="button"
                  onClick={onToggleDarkMode}
                  aria-label={
                    darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'
                  }
                  className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-baby-blue-soft transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <MaterialIcon
                    name={darkMode ? 'light_mode' : 'dark_mode'}
                    className="text-[20px]"
                  />
                </button>

                <button
                  type="button"
                  onClick={onToggleLargeText}
                  aria-pressed={largeText}
                  aria-label={
                    largeText
                      ? 'Desativar letras ampliadas'
                      : 'Ativar letras ampliadas'
                  }
                  className={`inline-flex items-center justify-center w-11 h-11 rounded-2xl border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    largeText
                      ? 'bg-baby-blue-soft dark:bg-dark-primary-container border-light-primary text-light-on-primary-container dark:text-dark-on-primary-container'
                      : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-baby-blue-soft'
                  }`}
                >
                  <MaterialIcon name="text_fields" className="text-[20px]" />
                </button>

                <button
                  type="button"
                  onClick={onOpenProfile}
                  aria-label="Abrir perfil e acessibilidade"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface transition-colors duration-150 hover:bg-baby-blue-soft dark:hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <MaterialIcon name="person" className="text-[22px]" />
                </button>
              </div>
            </div>

            {headerExtra}
          </header>

          <main
            id="conteudo-principal"
            tabIndex={-1}
            className="px-page-margin lg:px-0 pb-28 lg:pb-8 flex-1 focus:outline-none"
          >
            {children}
          </main>
        </div>
      </div>

      {/* Fixed Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Navegação principal"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 max-w-md mx-auto bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-xl border-t border-light-outline-variant dark:border-dark-outline-variant px-2 py-2"
      >
        <div
          role="tablist"
          aria-label="Seções do aplicativo"
          className="grid grid-cols-[1fr_1.35fr_1fr_1fr] gap-1"
        >
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                type="button"
                onClick={() => onSelectTab(item.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative flex flex-col items-center justify-center gap-1 min-h-[52px] py-1.5 px-1 rounded-2xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-light-on-primary-container dark:text-dark-on-primary-container'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-active"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 34,
                    }}
                    className="absolute inset-0 rounded-2xl bg-baby-blue-soft dark:bg-dark-primary-container"
                    aria-hidden="true"
                  />
                )}
                <MaterialIcon
                  name={item.icon}
                  filled={isActive}
                  className="relative z-10 text-[22px]"
                />
                <span className="relative z-10 font-label text-label-sm whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

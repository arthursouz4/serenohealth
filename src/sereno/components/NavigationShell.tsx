import React from 'react';
import { motion } from 'motion/react';
import type { MoodName, TabId } from '../types/flora';
import { MaterialIcon, WhiteTulipEmblem } from './TulipVisuals';
import { AccountControl } from '../auth/AccountControl';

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
    subtitle: 'Guias para florescer',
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

function BotanicalLine({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M38 246C65 198 88 159 123 120C150 89 181 57 220 22"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M90 161C62 156 45 139 40 112C68 114 86 130 90 161Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M128 116C126 87 139 65 163 53C168 81 156 103 128 116Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M166 78C148 61 144 40 152 19C174 33 180 53 166 78Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M75 185C98 183 115 191 125 211C101 216 83 207 75 185Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="220" cy="22" r="7" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="220" cy="22" r="15" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    </svg>
  );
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
    <div className="min-h-screen w-full overflow-x-hidden bg-light-surface dark:bg-dark-surface sereno-canvas-bg text-light-on-surface dark:text-dark-on-surface transition-colors duration-500">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-light-primary focus:text-light-on-primary focus:font-label focus:text-label-lg focus:shadow-lg"
      >
        Ir para o conteúdo principal
      </a>

      <div className="sereno-ambient" aria-hidden="true">
        <span className="sereno-ambient-orb" />
        <span className="sereno-ambient-orb" />
        <BotanicalLine className="sereno-botanical sereno-botanical-left hidden lg:block" />
        <BotanicalLine className="sereno-botanical sereno-botanical-right hidden lg:block" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col md:max-w-3xl lg:max-w-[1320px] lg:flex-row lg:gap-10 lg:px-10 lg:py-10">
        <aside
          aria-label="Menu principal"
          className="sereno-sidebar hidden lg:sticky lg:top-10 lg:flex lg:h-[calc(100vh-5rem)] lg:w-72 lg:shrink-0 lg:flex-col lg:justify-between lg:border lg:p-6"
        >
          <div className="flex flex-col gap-7">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="sereno-brand-mark inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] border border-light-primary-container/70 text-light-primary dark:border-dark-outline-variant dark:text-dark-primary"
                  aria-hidden="true"
                >
                  <WhiteTulipEmblem size={24} />
                </span>
                <div className="flex min-w-0 flex-col">
                  <span className="whitespace-nowrap font-headline text-[1.55rem] font-semibold leading-none tracking-tight text-light-on-surface dark:text-dark-on-surface">
                    Sereno
                  </span>
                  <span className="mt-1.5 truncate font-label text-[11px] font-medium tracking-wide text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Seu jardim interior
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onToggleDarkMode}
                aria-label={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[14px] border border-light-outline-variant/70 bg-light-surface-container-lowest/60 text-light-on-surface-variant transition-colors hover:-rotate-6 hover:bg-baby-blue-soft/70 hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container dark:text-dark-on-surface-variant dark:hover:bg-dark-surface-container-high dark:hover:text-dark-primary"
              >
                <MaterialIcon
                  name={darkMode ? 'light_mode' : 'dark_mode'}
                  className="text-[19px]"
                />
              </button>
            </div>

            <div className="flex items-center gap-3 px-1" aria-hidden="true">
              <span className="h-px flex-1 bg-light-outline-variant/70 dark:bg-dark-outline-variant" />
              <span className="h-1.5 w-1.5 rounded-full bg-sereno-sage" />
              <span className="h-px w-8 bg-light-outline-variant/70 dark:bg-dark-outline-variant" />
            </div>

            <nav aria-label="Seções do aplicativo" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectTab(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`group relative flex min-h-[62px] w-full items-center gap-3.5 rounded-[20px] px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                      isActive
                        ? 'text-light-on-primary-container dark:text-dark-on-primary-container'
                        : 'text-light-on-surface-variant hover:bg-light-surface-container-low/75 hover:text-light-on-surface dark:text-dark-on-surface-variant dark:hover:bg-dark-surface-container dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="desktop-nav-active"
                        transition={{ type: 'spring', stiffness: 390, damping: 34 }}
                        className="absolute inset-0 rounded-[20px] border border-light-primary-container/90 bg-baby-blue-soft/85 shadow-sm dark:border-dark-primary/25 dark:bg-dark-primary-container"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[13px] transition-colors ${
                        isActive
                          ? 'bg-tulip-white/70 dark:bg-dark-surface-container-lowest/35'
                          : 'bg-light-surface-container-low/70 group-hover:bg-tulip-white/70 dark:bg-dark-surface-container/70'
                      }`}
                      aria-hidden="true"
                    >
                      <MaterialIcon
                        name={item.icon}
                        filled={isActive}
                        className="text-[20px]"
                      />
                    </span>
                    <div className="relative z-10 flex min-w-0 flex-col">
                      <span className="whitespace-nowrap font-label text-label-lg">
                        {item.label}
                      </span>
                      <span className="mt-0.5 truncate font-body text-[11.5px] opacity-75">
                        {item.subtitle}
                      </span>
                    </div>
                    {isActive && (
                      <motion.span
                        layoutId="desktop-nav-dot"
                        className="relative z-10 ml-auto h-1.5 w-1.5 rounded-full bg-light-primary dark:bg-dark-primary"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="sereno-mood-note rounded-[22px] border p-4">
              <div className="relative z-10 flex items-center gap-3">
                <span
                  className="sereno-brand-mark inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-light-primary-container/60 text-light-primary dark:border-dark-outline-variant dark:text-dark-primary"
                  aria-hidden="true"
                >
                  <WhiteTulipEmblem size={19} />
                </span>
                <div className="flex min-w-0 flex-col">
                  <span className="sereno-kicker text-[9px] text-light-secondary dark:text-dark-secondary">
                    Seu tom de hoje
                  </span>
                  <span className="mt-0.5 truncate font-headline text-lg font-semibold text-light-on-primary-container dark:text-dark-on-primary-container">
                    {currentMood}
                  </span>
                </div>
              </div>
              <p className="relative z-10 mt-3 font-headline text-[13px] italic leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                “Cuidar de você também é um jeito de florescer.”
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={onToggleLargeText}
              aria-pressed={largeText}
              className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-[16px] px-3.5 py-2.5 font-label text-label-sm text-light-on-surface-variant transition-colors hover:bg-light-surface-container-low hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:text-dark-on-surface-variant dark:hover:bg-dark-surface-container dark:hover:text-dark-on-surface"
            >
              <span className="flex items-center gap-2.5">
                <MaterialIcon name="text_fields" className="text-[18px]" />
                <span>Texto ampliado</span>
              </span>
              <span className="text-light-primary dark:text-dark-primary">
                {largeText ? 'Ativo' : 'Padrão'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenProfile}
              className="group flex min-h-[62px] w-full items-center justify-between gap-3 rounded-[20px] border border-light-outline-variant/80 bg-light-surface-container-lowest/65 px-3.5 py-3 text-light-on-surface transition-all hover:border-light-primary-container hover:bg-baby-blue-soft/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container dark:text-dark-on-surface dark:hover:bg-dark-primary-container"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="sereno-brand-mark inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] text-light-primary dark:text-dark-primary">
                  <MaterialIcon name="person" className="text-[20px]" />
                </span>
                <div className="flex min-w-0 flex-col text-left">
                  <span className="truncate font-label text-label-lg">{userName}</span>
                  <span className="whitespace-nowrap font-label text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Perfil e conforto
                  </span>
                </div>
              </div>
              <MaterialIcon
                name="arrow_forward"
                className="shrink-0 text-[18px] text-light-on-surface-variant transition-transform group-hover:translate-x-0.5 dark:text-dark-on-surface-variant"
              />
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex flex-col gap-5 px-page-margin pb-6 pt-6 lg:px-0 lg:pb-6 lg:pt-1">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3.5">
                <span
                  className="sereno-brand-mark inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[16px] border border-light-primary-container/70 text-light-primary dark:border-dark-outline-variant dark:text-dark-primary lg:hidden"
                  aria-hidden="true"
                >
                  <WhiteTulipEmblem size={21} />
                </span>
                <div className="flex min-w-0 flex-col">
                  <span className="sereno-kicker mb-1 text-[9px] tabular-nums text-light-secondary dark:text-dark-secondary">
                    {dateLabel}
                  </span>
                  <motion.h1
                    key={pageTitle}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="text-balance font-headline text-[1.8rem] font-semibold leading-tight tracking-tight text-light-on-surface dark:text-dark-on-surface lg:text-[2.2rem]"
                  >
                    {pageTitle}
                  </motion.h1>
                </div>
              </div>

              <div className="hidden lg:block"><AccountControl /></div>
              <div className="sereno-header-note hidden items-center gap-2.5 rounded-full px-4 py-2.5 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant xl:flex">
                <MaterialIcon
                  name="local_florist"
                  className="text-[18px] text-light-secondary dark:text-dark-secondary"
                />
                <span>Um momento só seu</span>
              </div>

              <div className="flex shrink-0 items-center gap-2 lg:hidden">
                <button
                  type="button"
                  onClick={onToggleDarkMode}
                  aria-label={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[16px] border border-light-outline-variant/80 bg-light-surface-container-lowest/70 text-light-on-surface shadow-sm backdrop-blur-md transition-colors hover:bg-baby-blue-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface"
                >
                  <MaterialIcon
                    name={darkMode ? 'light_mode' : 'dark_mode'}
                    className="text-[19px]"
                  />
                </button>

                <button
                  type="button"
                  onClick={onToggleLargeText}
                  aria-pressed={largeText}
                  aria-label={largeText ? 'Desativar letras ampliadas' : 'Ativar letras ampliadas'}
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-[16px] border shadow-sm backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    largeText
                      ? 'border-light-primary bg-baby-blue-soft text-light-on-primary-container dark:border-dark-primary dark:bg-dark-primary-container dark:text-dark-on-primary-container'
                      : 'border-light-outline-variant/80 bg-light-surface-container-lowest/70 text-light-on-surface hover:bg-baby-blue-soft dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface'
                  }`}
                >
                  <MaterialIcon name="text_fields" className="text-[19px]" />
                </button>

                <button
                  type="button"
                  onClick={onOpenProfile}
                  aria-label="Abrir perfil e acessibilidade"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[16px] border border-light-outline-variant/80 bg-light-surface-container-lowest/70 text-light-on-surface shadow-sm backdrop-blur-md transition-colors hover:bg-baby-blue-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:hover:bg-dark-primary-container"
                >
                  <MaterialIcon name="person" className="text-[21px]" />
                </button>
              </div>
            </div>

            {headerExtra}
          </header>

          <div className="flex justify-end px-page-margin pb-4 lg:hidden"><AccountControl /></div>

          <main
            id="conteudo-principal"
            tabIndex={-1}
            className="flex-1 px-page-margin pb-32 focus:outline-none lg:px-0 lg:pb-10"
          >
            {children}
          </main>
        </div>
      </div>

      <nav
        aria-label="Navegação principal"
        className="sereno-mobile-nav fixed bottom-3 left-3 right-3 z-30 mx-auto max-w-[430px] px-2 py-2 lg:hidden"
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
                className={`relative flex min-h-[58px] shrink-0 flex-col items-center justify-center gap-1 whitespace-nowrap rounded-[19px] px-1 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  isActive
                    ? 'text-light-on-primary-container dark:text-dark-on-primary-container'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low dark:text-dark-on-surface-variant dark:hover:bg-dark-surface-container'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-active"
                    transition={{ type: 'spring', stiffness: 390, damping: 34 }}
                    className="absolute inset-0 rounded-[19px] border border-light-primary-container/75 bg-baby-blue-soft shadow-sm dark:border-dark-primary/25 dark:bg-dark-primary-container"
                    aria-hidden="true"
                  />
                )}
                <MaterialIcon
                  name={item.icon}
                  filled={isActive}
                  className="relative z-10 text-[21px]"
                />
                <span className="relative z-10 whitespace-nowrap font-label text-[10.5px] font-semibold">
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

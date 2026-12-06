import React, { useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AutocuidadosScreen } from './components/AutocuidadosScreen';
import { ConteudoScreen, LibrarySearchBar } from './components/ConteudoScreen';
import {
  DesabafoPrivacyBanner,
  DesabafoScreen,
} from './components/DesabafoScreen';
import {
  DiarioScreen,
  FLORA_DAILY_MESSAGES,
  FloraMascotHeaderWidget,
} from './components/DiarioScreen';
import { AppShell } from './components/NavigationShell';
import { ProfileModal } from './components/ProfileModal';
import { useFloraState } from './hooks/useFloraState';
import type { MoodName, TabId } from './types/flora';

function formatBrazilianDate(): string {
  const now = new Date();
  const weekday = now
    .toLocaleDateString('pt-BR', { weekday: 'short' })
    .replace('.', '');
  const formattedWeekday =
    weekday.charAt(0).toUpperCase() + weekday.slice(1);
  const day = now.getDate();
  const month = now.toLocaleDateString('pt-BR', { month: 'long' });
  return `${formattedWeekday}, ${day} de ${month}`;
}

export default function App() {
  const {
    state,
    setUserName,
    toggleDarkMode,
    toggleLargeText,
    toggleReduceMotion,
    setSelectedMood,
    toggleTag,
    saveJournalEntry,
    toggleHabit,
    addCustomHabit,
    toggleBookmark,
    incrementBreathingSession,
    resetAllData,
  } = useFloraState();

  const [activeTab, setActiveTab] = useState<TabId>('diario');
  const [floraMsgIndex, setFloraMsgIndex] = useState(0);
  const [customFloraMessage, setCustomFloraMessage] = useState<string | null>(
    null
  );
  const [libraryQuery, setLibraryQuery] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const [ventTyping, setVentTyping] = useState(false);
  const [ventThinking, setVentThinking] = useState(false);

  const dateLabel = useMemo(() => formatBrazilianDate(), []);

  const currentFloraMessage =
    customFloraMessage ?? FLORA_DAILY_MESSAGES[floraMsgIndex] ?? "";

  const handleCycleFloraMessage = () => {
    setCustomFloraMessage(null);
    setFloraMsgIndex((prev) => (prev + 1) % FLORA_DAILY_MESSAGES.length);
  };

  const handleSelectMood = (mood: MoodName, floraMessage: string) => {
    setSelectedMood(mood);
    setCustomFloraMessage(floraMessage);
  };

  const pageTitleMap: Record<TabId, string> = {
    diario: `Olá, ${state.userName}`,
    autocuidados: 'Auto-cuidados',
    conteudo: 'Conteúdo educativo',
    desabafo: 'Espaço de desabafo',
  };

  const headerExtra = useMemo(() => {
    if (activeTab === 'diario') {
      return (
        <FloraMascotHeaderWidget
          mood={state.selectedMood}
          message={currentFloraMessage}
          onCycleMessage={handleCycleFloraMessage}
          onNavigateTab={setActiveTab}
        />
      );
    }
    if (activeTab === 'conteudo') {
      return (
        <LibrarySearchBar
          query={libraryQuery}
          onChangeQuery={setLibraryQuery}
        />
      );
    }
    if (activeTab === 'desabafo') {
      return (
        <DesabafoPrivacyBanner
          expression={
            ventThinking ? 'thinking' : ventTyping ? 'listening' : 'calma'
          }
          statusText={
            ventThinking
              ? 'Estou lendo suas palavras com todo carinho...'
              : ventTyping
                ? 'Estou aqui ouvindo você sem pressa ou julgamentos.'
                : 'Aqui você pode falar tudo sem filtros ou julgamentos. Estou ouvindo com carinho.'
          }
        />
      );
    }
    return null;
  }, [
    activeTab,
    state.selectedMood,
    currentFloraMessage,
    libraryQuery,
    ventTyping,
    ventThinking,
  ]);

  const completedHabitsCount = state.habits.filter((h) => h.completed).length;

  return (
    <MotionConfig reducedMotion={state.reduceMotion ? 'always' : 'user'}>
      <AppShell
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        pageTitle={pageTitleMap[activeTab]}
        dateLabel={dateLabel}
        userName={state.userName}
        currentMood={state.selectedMood}
        darkMode={state.darkMode}
        onToggleDarkMode={toggleDarkMode}
        largeText={state.largeText}
        onToggleLargeText={toggleLargeText}
        onOpenProfile={() => setProfileOpen(true)}
        headerExtra={
          headerExtra ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={`header-${activeTab}`}
                initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{
                  opacity: 0,
                  y: -6,
                  filter: 'blur(4px)',
                  transition: { duration: 0.16, ease: [0.4, 0, 1, 1] },
                }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                {headerExtra}
              </motion.div>
            </AnimatePresence>
          ) : null
        }
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12, scale: 0.995 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: -6,
              transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
            }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeTab === 'diario' && (
              <DiarioScreen
                selectedMood={state.selectedMood}
                onSelectMood={handleSelectMood}
                selectedTags={state.selectedTags}
                onToggleTag={toggleTag}
                journalEntries={state.journalEntries}
                onSaveJournalEntry={saveJournalEntry}
              />
            )}

            {activeTab === 'autocuidados' && (
              <AutocuidadosScreen
                habits={state.habits}
                onToggleHabit={toggleHabit}
                onAddHabit={addCustomHabit}
                onCompleteBreathingSession={incrementBreathingSession}
              />
            )}

            {activeTab === 'conteudo' && (
              <ConteudoScreen
                searchQuery={libraryQuery}
                currentMood={state.selectedMood}
                bookmarkedIds={state.bookmarkedArticleIds}
                onToggleBookmark={toggleBookmark}
              />
            )}

            {activeTab === 'desabafo' && (
              <DesabafoScreen
                onNavigateTab={setActiveTab}
                onTypingChange={setVentTyping}
                onThinkingChange={setVentThinking}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </AppShell>

      <ProfileModal
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
        userName={state.userName}
        onUpdateName={setUserName}
        darkMode={state.darkMode}
        onToggleDarkMode={toggleDarkMode}
        largeText={state.largeText}
        onToggleLargeText={toggleLargeText}
        reduceMotion={state.reduceMotion}
        onToggleReduceMotion={toggleReduceMotion}
        journalCount={state.journalEntries.length}
        habitsCompletedCount={completedHabitsCount}
        habitsTotalCount={state.habits.length}
        bookmarksCount={state.bookmarkedArticleIds.length}
        breathingCount={state.breathingSessionsCompleted}
        onResetData={resetAllData}
      />
    </MotionConfig>
  );
}

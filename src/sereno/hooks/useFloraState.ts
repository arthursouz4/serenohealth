import { useEffect, useState } from 'react';
import { INITIAL_HABITS } from '../data/floraContent';
import type { HabitItem, JournalEntry, MoodName } from '../types/flora';

interface SerenoPersistedState {
  userName: string;
  darkMode: boolean;
  largeText: boolean;
  reduceMotion: boolean;
  selectedMood: MoodName;
  selectedTags: string[];
  journalEntries: JournalEntry[];
  habits: HabitItem[];
  bookmarkedArticleIds: string[];
  breathingSessionsCompleted: number;
}

const STORAGE_KEY = 'flora_wellness_state_v1';

const DEFAULT_STATE: SerenoPersistedState = {
  userName: 'Clara',
  darkMode: false,
  largeText: false,
  reduceMotion: false,
  selectedMood: 'Calma',
  selectedTags: ['Família'],
  journalEntries: [
    {
      id: 'seed-1',
      mood: 'Calma',
      text: 'Comecei o dia tomando um café tranquilo perto da janela e ouvindo música leve.',
      tags: ['Família', 'Saúde'],
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      dateLabel: 'Sáb, 5 de dez',
    },
  ],
  habits: INITIAL_HABITS,
  bookmarkedArticleIds: [],
  breathingSessionsCompleted: 0,
};

function loadInitialState(): SerenoPersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<SerenoPersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      habits:
        Array.isArray(parsed.habits) && parsed.habits.length > 0
          ? parsed.habits
          : DEFAULT_STATE.habits,
      journalEntries: Array.isArray(parsed.journalEntries)
        ? parsed.journalEntries
        : DEFAULT_STATE.journalEntries,
      selectedTags: Array.isArray(parsed.selectedTags)
        ? parsed.selectedTags
        : DEFAULT_STATE.selectedTags,
      bookmarkedArticleIds: Array.isArray(parsed.bookmarkedArticleIds)
        ? parsed.bookmarkedArticleIds
        : DEFAULT_STATE.bookmarkedArticleIds,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useFloraState() {
  const [state, setState] = useState<SerenoPersistedState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', state.darkMode);
    root.classList.toggle('text-large', state.largeText);
    root.classList.toggle('reduce-motion', state.reduceMotion);
  }, [state.darkMode, state.largeText, state.reduceMotion]);

  const setUserName = (userName: string) => {
    const trimmed = userName.trim();
    setState((prev) => ({
      ...prev,
      userName: trimmed || 'Clara',
    }));
  };

  const toggleDarkMode = () => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const toggleLargeText = () => {
    setState((prev) => ({ ...prev, largeText: !prev.largeText }));
  };

  const toggleReduceMotion = () => {
    setState((prev) => ({ ...prev, reduceMotion: !prev.reduceMotion }));
  };

  const setSelectedMood = (selectedMood: MoodName) => {
    setState((prev) => ({ ...prev, selectedMood }));
  };

  const toggleTag = (tag: string) => {
    setState((prev) => {
      const exists = prev.selectedTags.includes(tag);
      return {
        ...prev,
        selectedTags: exists
          ? prev.selectedTags.filter((t) => t !== tag)
          : [...prev.selectedTags, tag],
      };
    });
  };

  const saveJournalEntry = (text: string) => {
    const now = new Date();
    const formatted = now.toLocaleDateString('pt-BR', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
    const entry: JournalEntry = {
      id: `entry-${Date.now()}`,
      mood: state.selectedMood,
      text:
        text.trim() ||
        `Momento registrado com sentimento: ${state.selectedMood}.`,
      tags: [...state.selectedTags],
      createdAt: now.toISOString(),
      dateLabel: formatted.charAt(0).toUpperCase() + formatted.slice(1),
    };
    setState((prev) => ({
      ...prev,
      journalEntries: [entry, ...prev.journalEntries].slice(0, 20),
    }));
  };

  const toggleHabit = (habitId: string) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) =>
        h.id === habitId ? { ...h, completed: !h.completed } : h
      ),
    }));
  };

  const addCustomHabit = (title: string, subtitle: string) => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    const newHabit: HabitItem = {
      id: `habit-${Date.now()}`,
      title: cleanTitle,
      subtitle: subtitle.trim() || 'Cuidado pessoal',
      icon: 'spa',
      iconBgClass:
        'bg-baby-blue-soft dark:bg-sky-900/40 text-light-primary dark:text-sky-100',
      completed: false,
    };
    setState((prev) => ({
      ...prev,
      habits: [...prev.habits, newHabit],
    }));
  };

  const toggleBookmark = (articleId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedArticleIds.includes(articleId);
      return {
        ...prev,
        bookmarkedArticleIds: exists
          ? prev.bookmarkedArticleIds.filter((id) => id !== articleId)
          : [...prev.bookmarkedArticleIds, articleId],
      };
    });
  };

  const incrementBreathingSession = () => {
    setState((prev) => ({
      ...prev,
      breathingSessionsCompleted: prev.breathingSessionsCompleted + 1,
    }));
  };

  const resetAllData = () => {
    setState(DEFAULT_STATE);
  };

  return {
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
  };
}

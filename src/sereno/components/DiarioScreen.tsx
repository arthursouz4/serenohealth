import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EVENT_TAGS,
  FLORA_DAILY_MESSAGES,
  INITIAL_WEEKLY_POINTS,
  MOOD_OPTIONS,
} from '../data/floraContent';
import type { JournalEntry, MoodName, TabId } from '../types/flora';
import { moodToExpression } from './FloraCharacter';
import { FloraGuideCard } from './FloraGuideCard';
import { MaterialIcon, TulipDivider } from './TulipVisuals';

interface DiarioHeaderWidgetProps {
  mood: MoodName;
  message: string;
  onCycleMessage: () => void;
  onNavigateTab: (tab: TabId) => void;
}

export function FloraMascotHeaderWidget({
  mood,
  message,
  onCycleMessage,
  onNavigateTab,
}: DiarioHeaderWidgetProps) {
  const contextualAction = useMemo(() => {
    if (mood === 'Ansiosa') {
      return {
        label: 'Fazer respiração guiada',
        icon: 'air',
        onClick: () => onNavigateTab('autocuidados'),
      };
    }
    if (mood === 'Triste') {
      return {
        label: 'Desabafar com a Flora',
        icon: 'forum',
        onClick: () => onNavigateTab('desabafo'),
      };
    }
    if (mood === 'Cansada') {
      return {
        label: 'Ver guia de descanso',
        icon: 'menu_book',
        onClick: () => onNavigateTab('conteudo'),
      };
    }
    return undefined;
  }, [mood, onNavigateTab]);

  return (
    <FloraGuideCard
      title="Flora diz"
      subtitle="Toque nela para ouvir mais"
      message={message}
      expression={moodToExpression(mood)}
      onPokeFlora={onCycleMessage}
      action={contextualAction}
    />
  );
}

interface DiarioScreenProps {
  selectedMood: MoodName;
  onSelectMood: (mood: MoodName, floraMessage: string) => void;
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
  journalEntries: JournalEntry[];
  onSaveJournalEntry: (text: string) => void;
}

function buildSmoothSvgPath(points: Array<{ x: number; y: number }>): string {
  if (points.length === 0) return '';
  let d = `M${points[0]!.x} ${points[0]!.y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1]!;
    const curr = points[i]!;
    const cx1 = prev.x + (curr.x - prev.x) * 0.45;
    const cx2 = prev.x + (curr.x - prev.x) * 0.55;
    d += ` C${cx1.toFixed(1)} ${prev.y}, ${cx2.toFixed(1)} ${curr.y}, ${curr.x} ${curr.y}`;
  }
  return d;
}

export function DiarioScreen({
  selectedMood,
  onSelectMood,
  selectedTags,
  onToggleTag,
  journalEntries,
  onSaveJournalEntry,
}: DiarioScreenProps) {
  const [journalText, setJournalText] = useState('');
  const [showSaveFeedback, setShowSaveFeedback] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [inspectedDay, setInspectedDay] = useState<string | null>(null);

  const activeMoodObj = useMemo(
    () => MOOD_OPTIONS.find((m) => m.name === selectedMood) ?? MOOD_OPTIONS[1]!,
    [selectedMood]
  );

  const chartPoints = useMemo(() => {
    const xCoords = [16, 62, 108, 154, 200, 246, 286];
    const all = [
      ...INITIAL_WEEKLY_POINTS,
      {
        day: 'Dom',
        y: activeMoodObj.chartY,
        fill: activeMoodObj.chartColor,
        mood: activeMoodObj.name,
      },
    ];
    return all.map((pt, idx) => ({
      ...pt,
      x: xCoords[idx] ?? 0,
    }));
  }, [activeMoodObj]);

  const activeInspectedPoint = useMemo(
    () =>
      chartPoints.find((pt) => pt.day === inspectedDay) ??
      chartPoints[chartPoints.length - 1]!,
    [chartPoints, inspectedDay]
  );

  const linePath = useMemo(() => buildSmoothSvgPath(chartPoints), [chartPoints]);
  const areaPath = useMemo(() => {
    if (chartPoints.length === 0) return '';
    const last = chartPoints[chartPoints.length - 1]!;
    const first = chartPoints[0]!;
    return `${linePath} L${last.x} 92 L${first.x} 92 Z`;
  }, [linePath, chartPoints]);

  const handleSave = () => {
    onSaveJournalEntry(journalText);
    setJournalText('');
    setShowSaveFeedback(true);
    setTimeout(() => setShowSaveFeedback(false), 2600);
  };

  return (
    <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6">
      {/* Left/Primary Column: Mood Selector + Daily Journal */}
      <div className="flex flex-col gap-6 lg:col-span-7">
        {/* Mood Selector */}
        <section aria-labelledby="mood-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2
              id="mood-heading"
              className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
            >
              Como você está hoje?
            </h2>
            <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
              {selectedMood}
            </span>
          </div>

          <div
            className="flex flex-wrap gap-2.5"
            role="group"
            aria-label="Selecionar emoção do dia"
          >
            {MOOD_OPTIONS.map((mood) => {
              const isSelected = selectedMood === mood.name;
              return (
                <motion.button
                  key={mood.name}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  aria-pressed={isSelected}
                  onClick={() => onSelectMood(mood.name, mood.floraResponse)}
                  className={`sereno-chip inline-flex items-center gap-2 min-h-[48px] px-4 py-2.5 rounded-full font-label text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 ${
                    isSelected
                      ? `${mood.activeBgClass} border border-light-primary dark:border-dark-primary text-light-on-primary-container dark:text-dark-on-surface shadow-xs`
                      : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-baby-blue-soft/70 dark:hover:bg-dark-surface-container'
                  }`}
                >
                  <MaterialIcon
                    name={mood.icon}
                    filled={isSelected}
                    className={`text-[20px] ${
                      isSelected
                        ? 'text-light-on-primary-container dark:text-dark-primary'
                        : 'text-light-primary dark:text-dark-primary'
                    }`}
                  />
                  <span>{mood.name}</span>
                </motion.button>
              );
            })}
          </div>
        </section>

        <div className="lg:hidden">
          <TulipDivider />
        </div>

        {/* Daily Journal Entry Card */}
        <section aria-labelledby="journal-heading">
          <article className="w-full rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-4 sereno-card">
            <header className="flex flex-col gap-1">
              <h2
                id="journal-heading"
                className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
              >
                Escreva sobre o seu dia
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Um espaço acolhedor e privado para organizar seus pensamentos.
              </p>
            </header>

            <div className="flex flex-col gap-4">
              <label htmlFor="journal-entry" className="sr-only">
                Escreva sobre o seu dia
              </label>
              <textarea
                id="journal-entry"
                rows={4}
                value={journalText}
                onChange={(e) => setJournalText(e.target.value)}
                placeholder="O que marcou o seu dia até agora? Escreva sem pressa..."
                className="sereno-input w-full min-h-[128px] px-4 py-3.5 rounded-[20px] bg-light-surface-container-low/75 dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-lg text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/85 dark:placeholder:text-dark-on-surface-variant resize-none transition-colors focus:outline-none focus:border-light-primary focus:bg-light-surface-container-lowest dark:focus:bg-dark-surface-container-low"
              />

              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  O que influenciou seu dia?
                </span>
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label="Tags de acontecimentos"
                >
                  {EVENT_TAGS.map((tag) => {
                    const isPressed = selectedTags.includes(tag);
                    return (
                      <motion.button
                        key={tag}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        aria-pressed={isPressed}
                        onClick={() => onToggleTag(tag)}
                        className={`sereno-chip inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full font-label text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 ${
                          isPressed
                            ? 'bg-baby-blue-soft dark:bg-dark-primary-container border border-light-primary dark:border-dark-primary text-light-on-primary-container dark:text-dark-on-primary-container'
                            : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-baby-blue-soft/70 dark:hover:bg-dark-surface-container-high'
                        }`}
                      >
                        <span>{tag}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            <footer className="flex flex-col gap-2 pt-1">
              <motion.button
                type="button"
                whileTap={{ scale: 0.985 }}
                onClick={handleSave}
                className="sereno-primary-action w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 rounded-[18px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-opacity duration-150 hover:opacity-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <MaterialIcon name="edit_note" className="text-[20px]" />
                <span>Salvar registro</span>
              </motion.button>

              <div className="min-h-[20px] flex items-center justify-center">
                <AnimatePresence>
                  {showSaveFeedback && (
                    <motion.span
                      role="status"
                      aria-live="polite"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary dark:text-dark-primary"
                    >
                      <MaterialIcon
                        name="check_circle"
                        filled
                        className="text-[16px]"
                      />
                      <span>Registro salvo com carinho</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </footer>
          </article>
        </section>
      </div>

      {/* Right/Secondary Column: Weekly Trend & Recent Entries */}
      <div className="flex flex-col gap-6 lg:col-span-5">
        <section aria-labelledby="history-heading">
          <article className="w-full rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-4 sereno-card">
            <header className="flex items-center justify-between gap-2">
              <div className="flex flex-col">
                <h2
                  id="history-heading"
                  className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Tendência semanal
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Últimos 7 dias
                </p>
              </div>
              <span className="font-label text-label-sm text-light-on-primary-container dark:text-dark-primary tabular-nums shrink-0">
                {activeInspectedPoint.day} · {activeInspectedPoint.mood}
              </span>
            </header>

            <div className="w-full rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container p-4 flex flex-col gap-2">
              <svg
                viewBox="0 0 300 100"
                className="w-full h-24 overflow-visible"
                role="img"
                aria-label={`Gráfico de tendência semanal de humor com destaque para hoje (${selectedMood})`}
              >
                <defs>
                  <linearGradient id="moodAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--sereno-chart-area)" stopOpacity="0.45" />
                    <stop
                      offset="100%"
                      stopColor="var(--color-baby-blue-soft)"
                      stopOpacity="0.05"
                    />
                  </linearGradient>
                </defs>
                <line
                  x1="10"
                  y1="20"
                  x2="290"
                  y2="20"
                  stroke="var(--sereno-chart-grid)"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                  opacity="0.7"
                />
                <line
                  x1="10"
                  y1="50"
                  x2="290"
                  y2="50"
                  stroke="var(--sereno-chart-grid)"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                  opacity="0.7"
                />
                <line
                  x1="10"
                  y1="80"
                  x2="290"
                  y2="80"
                  stroke="var(--sereno-chart-grid)"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                  opacity="0.7"
                />

                <path d={areaPath} fill="url(#moodAreaGrad)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="var(--sereno-chart-line)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {chartPoints.map((pt, index) => {
                  const isActive = pt.day === activeInspectedPoint.day;
                  const isToday = index === chartPoints.length - 1;
                  return (
                    <circle
                      key={pt.day}
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive || isToday ? 6 : 4.5}
                      fill={pt.fill}
                      stroke="var(--sereno-chart-line)"
                      strokeWidth={isActive ? 2.8 : 2.2}
                      className="cursor-pointer transition-all"
                      onMouseEnter={() => setInspectedDay(pt.day)}
                      onClick={() => setInspectedDay(pt.day)}
                    >
                      <title>{`${pt.day}: ${pt.mood}`}</title>
                    </circle>
                  );
                })}
              </svg>

              <div className="grid grid-cols-7 text-center pt-1">
                {chartPoints.map((pt) => {
                  const isActive = pt.day === activeInspectedPoint.day;
                  return (
                    <button
                      key={pt.day}
                      type="button"
                      onClick={() => setInspectedDay(pt.day)}
                      className={`min-h-[32px] rounded-lg font-label text-label-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        isActive
                          ? 'text-light-primary dark:text-dark-primary font-bold bg-baby-blue-soft/70 dark:bg-dark-primary-container'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary'
                      }`}
                    >
                      {pt.day}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Você registrou momentos de calma em 5 dos últimos 7 dias. Continue no seu ritmo.
            </p>

            {/* Saved Entries Accordion */}
            <div className="pt-2 border-t border-light-outline-variant/60 dark:border-dark-outline-variant flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setShowHistory((prev) => !prev)}
                aria-expanded={showHistory}
                className="w-full min-h-[44px] flex items-center justify-between gap-2 text-left font-label text-label-lg text-light-primary dark:text-dark-primary hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-xl px-1"
              >
                <span>Registros salvos ({journalEntries.length})</span>
                <MaterialIcon
                  name={showHistory ? 'expand_less' : 'expand_more'}
                  className="text-[20px]"
                />
              </button>

              <AnimatePresence initial={false}>
                {showHistory && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col gap-3 max-h-72 overflow-y-auto pr-1"
                  >
                    {journalEntries.map((entry) => (
                      <div
                        key={entry.id}
                        className="rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container p-3.5 flex flex-col gap-1.5"
                      >
                        <div className="flex items-center justify-between gap-2 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          <span className="text-light-primary dark:text-dark-primary">
                            {entry.mood}
                          </span>
                          <span className="tabular-nums">{entry.dateLabel}</span>
                        </div>
                        <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
                          {entry.text}
                        </p>
                        {entry.tags.length > 0 && (
                          <div className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {entry.tags.join(' · ')}
                          </div>
                        )}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}

export { FLORA_DAILY_MESSAGES };

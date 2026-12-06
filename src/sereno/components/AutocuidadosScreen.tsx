import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BREATHING_RHYTHMS } from '../data/floraContent';
import type { BreathingRhythmId, HabitItem } from '../types/flora';
import { Flora3DCanvas } from './Flora3DCanvas';
import { MaterialIcon, TulipDivider, WhiteTulipEmblem } from './TulipVisuals';

interface AutocuidadosScreenProps {
  habits: HabitItem[];
  onToggleHabit: (habitId: string) => void;
  onAddHabit: (title: string, subtitle: string) => void;
  onCompleteBreathingSession: () => void;
}

export function AutocuidadosScreen({
  habits,
  onToggleHabit,
  onAddHabit,
  onCompleteBreathingSession,
}: AutocuidadosScreenProps) {
  const [rhythmId, setRhythmId] = useState<BreathingRhythmId>('4-4-6');
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [totalElapsed, setTotalElapsed] = useState(0);
  const [showAddHabit, setShowAddHabit] = useState(false);
  const [newHabitTitle, setNewHabitTitle] = useState('');
  const [newHabitSubtitle, setNewHabitSubtitle] = useState('');

  const activeRhythm = useMemo(
    () =>
      BREATHING_RHYTHMS.find((r) => r.id === rhythmId) ?? BREATHING_RHYTHMS[0]!,
    [rhythmId]
  );

  const currentPhase = activeRhythm.phases[phaseIdx] ?? activeRhythm.phases[0]!;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setTotalElapsed((prev) => {
        const next = prev + 1;
        if (next === 120) {
          onCompleteBreathingSession();
        }
        return next;
      });
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setPhaseIdx((currIdx) => {
            const nextIdx = (currIdx + 1) % activeRhythm.phases.length;
            setSecondsLeft(activeRhythm.phases[nextIdx]!.secs);
            return nextIdx;
          });
          return 1;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [running, activeRhythm, onCompleteBreathingSession]);

  const handleSelectRhythm = (nextId: BreathingRhythmId) => {
    setRhythmId(nextId);
    const nextRhythm =
      BREATHING_RHYTHMS.find((r) => r.id === nextId) ?? BREATHING_RHYTHMS[0]!;
    setPhaseIdx(0);
    setSecondsLeft(nextRhythm.phases[0]!.secs);
    setTotalElapsed(0);
  };

  const handleToggleBreathing = () => {
    if (running) {
      setRunning(false);
    } else {
      setPhaseIdx(0);
      setSecondsLeft(activeRhythm.phases[0]!.secs);
      setRunning(true);
    }
  };

  const completedCount = habits.filter((h) => h.completed).length;
  const allHabitsDone = habits.length > 0 && completedCount === habits.length;

  const handleAddHabitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitTitle.trim()) return;
    onAddHabit(newHabitTitle, newHabitSubtitle);
    setNewHabitTitle('');
    setNewHabitSubtitle('');
    setShowAddHabit(false);
  };

  const sessionRemaining = Math.max(0, 120 - totalElapsed);
  const mins = String(Math.floor(sessionRemaining / 60)).padStart(2, '0');
  const secs = String(sessionRemaining % 60).padStart(2, '0');

  const circleTargetScale = !running
    ? 1
    : currentPhase.label === 'Inspire' || currentPhase.label === 'Segure'
      ? 1.14
      : 0.92;

  const haloTargetScale = !running
    ? 1
    : currentPhase.label === 'Inspire' || currentPhase.label === 'Segure'
      ? 1.34
      : 0.96;

  const floraBreathingCue = !running
    ? activeRhythm.description
    : currentPhase.label === 'Inspire'
      ? 'Inspire devagar comigo pelo nariz...'
      : currentPhase.label === 'Segure'
        ? 'Segure o ar com suavidade, sem tensão...'
        : 'Expire devagar pela boca, soltando o peso...';

  return (
    <div className="flex flex-col gap-6">
      {/* Sereno White-Tulip Care Summary Banner (no duplicate 2D bunny) */}
      <div className="sereno-care-banner sereno-card w-full border p-5 flex flex-col gap-4">
        <div className="flex items-center gap-3.5">
          <span
            className="sereno-brand-mark inline-flex items-center justify-center w-12 h-12 rounded-[18px] bg-tulip-white dark:bg-dark-surface-container-lowest border border-light-primary-container/60 dark:border-dark-outline-variant text-light-primary dark:text-dark-primary shrink-0"
            aria-hidden="true"
          >
            <WhiteTulipEmblem size={23} />
          </span>
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex items-center flex-wrap gap-1.5 text-light-on-primary-container dark:text-dark-on-primary-container">
              <span className="font-headline text-lg font-semibold">Sua pausa de autocuidado</span>
              <span aria-hidden="true">·</span>
              <span className="font-label text-label-sm opacity-80">
                {allHabitsDone
                  ? 'Todos os hábitos concluídos'
                  : `${completedCount} de ${habits.length} cuidados hoje`}
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-primary-container/85 dark:text-dark-on-primary-container/85 text-pretty">
              {allHabitsDone
                ? 'Que orgulho! Você cuidou de si com muito carinho hoje. Aproveite uma respiração tranquila com a Flora.'
                : 'Respire no seu próprio ritmo. Cada pequeno hábito concluído é uma semente de bem-estar.'}
            </p>
          </div>
        </div>
        <div
          className="sereno-progress-track ml-1"
          role="progressbar"
          aria-label="Progresso dos cuidados de hoje"
          aria-valuemin={0}
          aria-valuemax={habits.length}
          aria-valuenow={completedCount}
        >
          <div
            className="sereno-progress-fill"
            style={{ width: `${habits.length ? (completedCount / habits.length) * 100 : 0}%` }}
          />
        </div>
      </div>

      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6">
        {/* Section 1: Guided Breathing */}
        <section aria-labelledby="breathing-heading" className="lg:col-span-6">
          <article className="sereno-breathing-card w-full rounded-2xl bg-baby-blue-soft dark:bg-dark-primary-container border border-light-primary-container dark:border-dark-primary/40 p-5 flex flex-col gap-4 sereno-card">
            <header className="flex items-center justify-between gap-2">
              <div className="flex flex-col">
                <h2
                  id="breathing-heading"
                  className="font-title text-title-md text-light-on-primary-container dark:text-dark-on-primary-container"
                >
                  Respiração guiada
                </h2>
                <p className="font-body text-body-md text-light-on-primary-container dark:text-dark-on-primary-container">
                  Pausa de 2 minutos com a Flora
                </p>
              </div>
              <span
                className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-tulip-white dark:bg-dark-surface-container-lowest border border-light-primary-container text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              >
                <MaterialIcon name="air" className="text-[22px]" />
              </span>
            </header>

            {/* Rhythm Selector */}
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Escolher ritmo de respiração"
            >
              {BREATHING_RHYTHMS.map((rhythm) => {
                const isSelected = rhythm.id === rhythmId;
                return (
                  <motion.button
                    key={rhythm.id}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectRhythm(rhythm.id)}
                    className={`sereno-chip inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full font-label text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-tulip-white dark:bg-dark-surface-container-lowest border border-light-primary dark:border-dark-primary text-light-on-primary-container dark:text-dark-primary shadow-xs'
                        : 'bg-light-surface-container-lowest/80 dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-tulip-white dark:hover:bg-dark-surface-container-high'
                    }`}
                  >
                    <span>{rhythm.label}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Open Breathing Stage with Unboxed 3D Flora Breathing in Sync */}
            <div className="w-full py-2 px-2 flex flex-col items-center justify-center gap-4">
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                <Flora3DCanvas
                  expression={running ? 'breathing' : 'calma'}
                  breathingPhase={running ? currentPhase.label : null}
                  size="lg"
                  interactive
                  ariaLabel="Mascote Flora em 3D respirando junto com você"
                />

                <div className="relative flex items-center justify-center w-32 h-32">
                  <motion.div
                    animate={{
                      scale: haloTargetScale,
                      opacity: running ? 0.55 : 0.25,
                    }}
                    transition={{
                      duration: running ? 1.2 : 0.4,
                      ease: 'easeInOut',
                    }}
                    className="absolute w-24 h-24 rounded-full bg-tulip-white/75 dark:bg-dark-primary/25"
                    aria-hidden="true"
                  />
                  <motion.div
                    animate={{ scale: circleTargetScale }}
                    transition={{
                      duration: running ? 1.1 : 0.35,
                      ease: 'easeInOut',
                    }}
                    className="relative z-10 w-24 h-24 rounded-full bg-tulip-white dark:bg-dark-surface-container-lowest border-2 border-light-primary dark:border-dark-primary flex flex-col items-center justify-center shadow-sm"
                  >
                    <span className="font-headline text-headline-md text-light-on-primary-container dark:text-dark-primary tabular-nums">
                      {secondsLeft}s
                    </span>
                    <span
                      aria-live="polite"
                      className="font-label text-label-sm text-light-on-primary-container dark:text-dark-on-surface"
                    >
                      {currentPhase.label}
                    </span>
                  </motion.div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-1 text-center">
                <p className="font-body text-body-md text-light-on-primary-container dark:text-dark-on-primary-container text-pretty">
                  {floraBreathingCue}
                </p>
                {running && (
                  <span className="font-mono text-[12px] text-light-primary dark:text-dark-primary tabular-nums">
                    {mins}:{secs} restantes
                  </span>
                )}
              </div>
            </div>

            <footer>
              <motion.button
                type="button"
                whileTap={{ scale: 0.985 }}
                onClick={handleToggleBreathing}
                className="sereno-primary-action w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 rounded-[18px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-opacity duration-150 hover:opacity-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <MaterialIcon name={running ? 'pause' : 'play_arrow'} filled className="text-[19px]" />
                <span>
                  {running ? 'Pausar respiração' : 'Iniciar respiração'}
                </span>
              </motion.button>
            </footer>
          </article>
        </section>

        <div className="lg:hidden">
          <TulipDivider />
        </div>

        {/* Section 2: Healthy Habits */}
        <section aria-labelledby="habits-heading" className="lg:col-span-6">
          <article className="w-full rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-4 sereno-card">
            <header className="flex items-center justify-between gap-2">
              <div className="flex flex-col">
                <h2
                  id="habits-heading"
                  className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Hábitos de hoje
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Pequenos cuidados diários
                </p>
              </div>
              <span className="font-label text-label-sm text-light-on-primary-container dark:text-dark-primary tabular-nums shrink-0">
                {completedCount} de {habits.length} feitos
              </span>
            </header>

            <div
              className="flex flex-col gap-2.5"
              role="group"
              aria-label="Lista de hábitos saudáveis"
            >
              {habits.map((habit) => (
                <motion.button
                  key={habit.id}
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  aria-pressed={habit.completed}
                  onClick={() => onToggleHabit(habit.id)}
                  className={`w-full min-h-[56px] px-4 py-3 rounded-2xl border flex items-center justify-between gap-3 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    habit.completed
                      ? 'bg-baby-blue-soft dark:bg-dark-primary-container border-light-primary dark:border-dark-primary'
                      : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant hover:bg-baby-blue-soft/70 dark:hover:bg-dark-surface-container-high'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-2xl shrink-0 ${habit.iconBgClass}`}
                      aria-hidden="true"
                    >
                      <MaterialIcon name={habit.icon} className="text-[20px]" />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span
                        className={`font-label text-label-lg truncate ${
                          habit.completed
                            ? 'text-light-on-primary-container dark:text-dark-on-primary-container'
                            : 'text-light-on-surface dark:text-dark-on-surface'
                        }`}
                      >
                        {habit.title}
                      </span>
                      <span
                        className={`font-label text-label-sm truncate ${
                          habit.completed
                            ? 'text-light-on-primary-container dark:text-dark-on-primary-container opacity-85'
                            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                        }`}
                      >
                        {habit.subtitle}
                      </span>
                    </div>
                  </div>
                  <MaterialIcon
                    name={
                      habit.completed
                        ? 'check_circle'
                        : 'radio_button_unchecked'
                    }
                    filled={habit.completed}
                    className={`text-[24px] shrink-0 transition-transform duration-150 ${
                      habit.completed
                        ? 'text-light-primary dark:text-dark-primary scale-105'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  />
                </motion.button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {!showAddHabit ? (
                <motion.button
                  key="add-habit-trigger"
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowAddHabit(true)}
                  className="w-full min-h-[44px] px-4 py-2 rounded-2xl border border-dashed border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-dark-primary font-label text-label-lg hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <MaterialIcon name="add" className="text-[20px]" />
                  <span>Adicionar cuidado</span>
                </motion.button>
              ) : (
                <motion.form
                  key="add-habit-form"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  onSubmit={handleAddHabitSubmit}
                  className="rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container p-4 flex flex-col gap-3"
                >
                  <label htmlFor="new-habit-title" className="sr-only">
                    Nome do novo cuidado
                  </label>
                  <input
                    id="new-habit-title"
                    type="text"
                    placeholder="Ex: Tomar um chá morno"
                    value={newHabitTitle}
                    onChange={(e) => setNewHabitTitle(e.target.value)}
                    className="sereno-input w-full min-h-[44px] px-3.5 py-2 rounded-[16px] bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
                  />
                  <label htmlFor="new-habit-subtitle" className="sr-only">
                    Categoria do cuidado
                  </label>
                  <input
                    id="new-habit-subtitle"
                    type="text"
                    placeholder="Categoria (ex: Acolhimento)"
                    value={newHabitSubtitle}
                    onChange={(e) => setNewHabitSubtitle(e.target.value)}
                    className="sereno-input w-full min-h-[44px] px-3.5 py-2 rounded-[16px] bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
                  />
                  <div className="flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => setShowAddHabit(false)}
                      className="min-h-[44px] px-4 py-2 rounded-xl font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="min-h-[44px] px-5 py-2 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm hover:opacity-90"
                    >
                      Adicionar
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </article>
        </section>
      </div>
    </div>
  );
}

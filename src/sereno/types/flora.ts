export type TabId = 'diario' | 'autocuidados' | 'conteudo' | 'desabafo';

export type MoodName = 'Feliz' | 'Calma' | 'Ansiosa' | 'Triste' | 'Cansada';

export interface MoodOption {
  name: MoodName;
  icon: string;
  activeBgClass: string;
  chartColor: string;
  chartY: number;
  floraResponse: string;
}

export interface JournalEntry {
  id: string;
  mood: MoodName;
  text: string;
  tags: string[];
  createdAt: string;
  dateLabel: string;
}

export interface HabitItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  iconBgClass: string;
  completed: boolean;
}

export type ArticleCategory = 'Todos' | 'Ansiedade' | 'Sono' | 'Autoestima' | 'Mindfulness';

export interface EducationalArticle {
  id: string;
  category: Exclude<ArticleCategory, 'Todos'>;
  title: string;
  summary: string;
  readTime: string;
  icon: string;
  iconBgClass: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  paragraphs: string[];
  practiceTip: string;
}

export interface BreathingPhase {
  label: 'Inspire' | 'Segure' | 'Expire';
  secs: number;
  scaleClass: string;
}

export type BreathingRhythmId = '4-4-6' | '4-7-8';

export interface BreathingRhythm {
  id: BreathingRhythmId;
  label: string;
  description: string;
  phases: BreathingPhase[];
}

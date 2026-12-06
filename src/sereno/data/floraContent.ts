import mascotAsset from '@/assets/flora_mascot_tulip_1796573134483.jpg.asset.json';
import featuredAsset from '@/assets/conteudo_destaque_tulipa_1796573134450.jpg.asset.json';
import type {
  BreathingRhythm,
  EducationalArticle,
  HabitItem,
  MoodOption,
} from '../types/flora';

export const FLORA_MASCOT_IMAGE = mascotAsset.url;

export const FEATURED_ARTICLE_IMAGE = featuredAsset.url;

export const FLORA_DAILY_MESSAGES: string[] = [
  'Bom dia! Que bom ter você aqui. Como o seu coração está se sentindo hoje?',
  'Lembre-se: cada pequena pausa para respirar já é um ato de carinho com você.',
  'Não existe emoção errada. Estou aqui para acolher o que você quiser compartilhar.',
  'Como uma tulipa branca, você também floresce no seu próprio tempo.',
];

export const MOOD_OPTIONS: MoodOption[] = [
  {
    name: 'Feliz',
    icon: 'sentiment_very_satisfied',
    activeBgClass: 'bg-pastel-butter dark:bg-amber-900/40',
    chartColor: '#FEF3C7',
    chartY: 22,
    floraResponse:
      'Que alegria sentir o seu dia mais leve! Guarde esse momento no seu diário.',
  },
  {
    name: 'Calma',
    icon: 'sentiment_satisfied',
    activeBgClass: 'bg-baby-blue-soft dark:bg-sky-900/40',
    chartColor: '#93C5FD',
    chartY: 28,
    floraResponse:
      'A serenidade é um abraço gentil. Aproveite esse ritmo tranquilo.',
  },
  {
    name: 'Ansiosa',
    icon: 'sentiment_neutral',
    activeBgClass: 'bg-pastel-lavender dark:bg-violet-900/40',
    chartColor: '#EDE9FE',
    chartY: 60,
    floraResponse:
      'Tudo bem sentir ansiedade. Que tal fazer uma pausa suave em Auto-cuidados?',
  },
  {
    name: 'Triste',
    icon: 'sentiment_dissatisfied',
    activeBgClass: 'bg-pastel-rose dark:bg-rose-900/40',
    chartColor: '#FFE4E6',
    chartY: 68,
    floraResponse:
      'Sinto muito que hoje esteja pesado. Se quiser, você pode desabafar aqui sem pressa.',
  },
  {
    name: 'Cansada',
    icon: 'bedtime',
    activeBgClass: 'bg-pastel-peach dark:bg-orange-900/40',
    chartColor: '#FFEDD5',
    chartY: 52,
    floraResponse:
      'Seu corpo e mente merecem descanso. Seja gentil com você hoje.',
  },
];

export const EVENT_TAGS: string[] = [
  'Estudo',
  'Família',
  'Saúde',
  'Amigos',
  'Trabalho',
];

export const INITIAL_WEEKLY_POINTS: Array<{
  day: string;
  y: number;
  fill: string;
  mood: string;
}> = [
  { day: 'Seg', y: 55, fill: '#FFFFFF', mood: 'Cansada' },
  { day: 'Ter', y: 32, fill: '#FEF3C7', mood: 'Feliz' },
  { day: 'Qua', y: 62, fill: '#EDE9FE', mood: 'Ansiosa' },
  { day: 'Qui', y: 42, fill: '#E0F2FE', mood: 'Calma' },
  { day: 'Sex', y: 26, fill: '#D1FAE5', mood: 'Feliz' },
  { day: 'Sáb', y: 38, fill: '#E0F2FE', mood: 'Calma' },
];

export const INITIAL_HABITS: HabitItem[] = [
  {
    id: 'agua',
    title: 'Beber 2L de água',
    subtitle: 'Hidratação',
    icon: 'water_drop',
    iconBgClass: 'bg-tulip-white dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary',
    completed: true,
  },
  {
    id: 'luz',
    title: '10 min de luz natural',
    subtitle: 'Energia e humor',
    icon: 'wb_sunny',
    iconBgClass: 'bg-pastel-butter dark:bg-amber-900/40 text-light-on-surface dark:text-amber-100',
    completed: true,
  },
  {
    id: 'telas',
    title: 'Pausa sem telas à noite',
    subtitle: 'Descanso',
    icon: 'bedtime',
    iconBgClass: 'bg-pastel-lavender dark:bg-violet-900/40 text-light-on-surface dark:text-violet-100',
    completed: false,
  },
  {
    id: 'caminhada',
    title: 'Caminhada leve de 15 min',
    subtitle: 'Movimento',
    icon: 'directions_walk',
    iconBgClass: 'bg-pastel-mint dark:bg-emerald-900/40 text-light-on-surface dark:text-emerald-100',
    completed: false,
  },
];

export const BREATHING_RHYTHMS: BreathingRhythm[] = [
  {
    id: '4-4-6',
    label: 'Calma (4-4-6)',
    description: 'Equilíbrio suave para acalmar os batimentos.',
    phases: [
      { label: 'Inspire', secs: 4, scaleClass: 'scale-110' },
      { label: 'Segure', secs: 4, scaleClass: 'scale-110' },
      { label: 'Expire', secs: 6, scaleClass: 'scale-95' },
    ],
  },
  {
    id: '4-7-8',
    label: 'Sono (4-7-8)',
    description: 'Expiração longa para desacelerar antes de dormir.',
    phases: [
      { label: 'Inspire', secs: 4, scaleClass: 'scale-110' },
      { label: 'Segure', secs: 7, scaleClass: 'scale-110' },
      { label: 'Expire', secs: 8, scaleClass: 'scale-95' },
    ],
  },
];

export const FEATURED_ARTICLE: EducationalArticle = {
  id: 'ansiedade-sem-julgamentos',
  category: 'Ansiedade',
  title: 'Entendendo a ansiedade sem julgamentos',
  summary:
    'Pequenos passos gentis para reconhecer sinais do corpo e acalmar a mente.',
  readTime: '5 min de leitura',
  icon: 'spa',
  iconBgClass: 'bg-baby-blue-soft text-light-on-primary-container',
  featured: true,
  image: FEATURED_ARTICLE_IMAGE,
  imageAlt: 'Diário aberto com uma tulipa branca sob luz suave da manhã',
  paragraphs: [
    'Sentir ansiedade não é um sinal de fraqueza — é um mecanismo natural de proteção do seu corpo tentando antecipar desafios. Quando ela aparece, o primeiro passo mais acolhedor é parar de lutar contra a sensação e apenas observá-la com curiosidade.',
    'Perceba onde o desconforto mora no seu corpo agora: os ombros estão elevados? A respiração ficou curta? Nomear em voz baixa ou no diário ("estou notando um aperto no peito") ajuda o cérebro a sair do piloto automático e retomar a sensação de segurança.',
    'Em vez de exigir calma imediata, convide pequenas âncoras sensoriais: apoiar bem os pés no chão, sentir a temperatura de uma xícara morna ou fazer três expirações mais longas que a inspiração.',
  ],
  practiceTip:
    'Prática rápida: olhe ao redor e encontre 3 coisas azuis ou brancas no ambiente. Descreva a textura delas mentalmente por 20 segundos.',
};

export const LIBRARY_ARTICLES: EducationalArticle[] = [
  {
    id: 'higiene-do-sono',
    category: 'Sono',
    title: 'Higiene do sono: preparando a mente para descansar',
    summary:
      'Ritual noturno leve para desacelerar os pensamentos antes de dormir.',
    readTime: '4 min',
    icon: 'bedtime',
    iconBgClass: 'bg-pastel-peach dark:bg-orange-900/40 text-light-on-surface dark:text-orange-100',
    paragraphs: [
      'O sono reparador começa cerca de 45 minutos antes de você fechar os olhos. Luzes muito fortes e telas brilhantes mantêm o cérebro em estado de alerta, atrasando a liberação natural de melatonina.',
      'Criar um pequeno ritual de transição — como diminuir as luzes, tomar um chá sem cafeína ou anotar três pendências no papel para tirá-las da cabeça — avisa ao corpo que o dia terminou com segurança.',
      'Se o sono não vier em 20 minutos, evite ficar olhando o relógio. Levante-se brevemente, leia algumas páginas em luz suave e volte para a cama quando sentir as pálpebras pesarem.',
    ],
    practiceTip:
      'Hoje à noite, experimente deixar o celular carregando fora do alcance da cama 30 minutos antes de dormir.',
  },
  {
    id: 'respiracao-4-7-8',
    category: 'Mindfulness',
    title: 'Respiração 4-7-8: como acalmar o sistema nervoso',
    summary:
      'Entenda por que expirar devagar envia um sinal imediato de segurança.',
    readTime: '3 min',
    icon: 'air',
    iconBgClass: 'bg-baby-blue-soft dark:bg-sky-900/40 text-light-on-primary-container dark:text-sky-100',
    paragraphs: [
      'A respiração é a única função automática do corpo que também podemos guiar voluntariamente. Quando alongamos a expiração, estimulamos o nervo vago, que reduz a frequência cardíaca e suaviza a resposta de estresse.',
      'Na técnica 4-7-8, você inspira suavemente pelo nariz contando até 4, sustenta o ar com conforto por 7 segundos e solta pela boca de maneira contínua durante 8 segundos.',
      'Não se preocupe se no começo parecer longo: o mais importante é manter a proporção confortável, sem forçar os pulmões. Três ou quatro ciclos já costumam trazer uma sensação perceptível de alívio.',
    ],
    practiceTip:
      'Você pode praticar exatamente esse ritmo agora na aba Auto-cuidados selecionando Sono (4-7-8).',
  },
  {
    id: 'autocompaixao-dias-dificeis',
    category: 'Autoestima',
    title: 'Autocompaixão nos dias mais difíceis',
    summary:
      'Como falar consigo mesma com a mesma gentileza que você oferece a quem ama.',
    readTime: '6 min',
    icon: 'favorite',
    iconBgClass: 'bg-pastel-rose dark:bg-rose-900/40 text-light-on-surface dark:text-rose-100',
    paragraphs: [
      'Nos dias em que erramos ou nos sentimos sem energia, a voz interna costuma ser muito mais dura conosco do que jamais seríamos com uma amiga querida. A autocompaixão não é indulgência; é coragem emocional para cuidar da própria dor.',
      'Ela se apoia em três pilares simples: reconhecer que o momento está difícil sem exagerar nem minimizar, lembrar que falhar e sentir cansaço faz parte da experiência humana, e escolher uma frase de cuidado para si.',
      'Da próxima vez que surgir a autocrítica, pergunte-se: "O que eu diria agora para alguém que eu amo muito se estivesse passando por exatamente isso?"',
    ],
    practiceTip:
      'Coloque uma mão sobre o peito ou sobre o ombro por alguns instantes e diga mentalmente: "Estou fazendo o melhor que posso hoje."',
  },
  {
    id: 'limites-saudaveis',
    category: 'Ansiedade',
    title: 'Limites saudáveis no trabalho e estudos',
    summary:
      'Estratégias práticas para proteger sua energia sem culpa.',
    readTime: '5 min',
    icon: 'shield',
    iconBgClass: 'bg-pastel-lavender dark:bg-violet-900/40 text-light-on-surface dark:text-violet-100',
    paragraphs: [
      'Dizer sim para tudo frequentemente significa dizer não para o nosso próprio descanso e equilíbrio. Estabelecer limites claros não afasta quem se importa com você; pelo contrário, torna suas relações e entregas mais sustentáveis.',
      'Comece pequeno: defina um horário simbólico para encerrar tarefas, silencie notificações fora do expediente e use frases gentis e diretas como "Hoje não consigo assumir isso, mas posso olhar amanhã".',
      'Sentir um leve desconforto ou culpa ao começar a dizer não é comum — isso não significa que o limite esteja errado, apenas que você está aprendendo um hábito novo de cuidado.',
    ],
    practiceTip:
      'Escolha um único limite pequeno para praticar esta semana — como fazer uma pausa real de 15 minutos no almoço.',
  },
];

export const VENT_STARTERS: Array<{ label: string; starterText: string }> = [
  {
    label: 'Estou sobrecarregada',
    starterText: 'Estou me sentindo sobrecarregada hoje porque ',
  },
  {
    label: 'Soltar um peso',
    starterText: 'Preciso soltar um peso que venho guardando: ',
  },
  {
    label: 'Só quero ser ouvida',
    starterText: 'Só quero ser ouvida agora sem precisar resolver nada: ',
  },
];

export function generateFloraVentReply(text: string): string {
  const normalized = text.toLowerCase();
  if (
    normalized.includes('cansad') ||
    normalized.includes('exaust') ||
    normalized.includes('sono') ||
    normalized.includes('energia')
  ) {
    return 'Dá para sentir o quanto você tem se esforçado. Seu cansaço é um pedido legítimo de pausa — hoje, permita-se fazer apenas o essencial e descansar sem culpa.';
  }
  if (
    normalized.includes('ansios') ||
    normalized.includes('medo') ||
    normalized.includes('preocup') ||
    normalized.includes('sobrecarreg')
  ) {
    return 'Obrigada por confiar isso a mim. Quando tudo parece demais ao mesmo tempo, você não precisa resolver o mês inteiro hoje — apenas o próximo passo gentil. Respire fundo comigo.';
  }
  if (
    normalized.includes('trist') ||
    normalized.includes('chor') ||
    normalized.includes('sozinh') ||
    normalized.includes('difícil') ||
    normalized.includes('dificil')
  ) {
    return 'Sinto muito que esteja doendo assim. Você não precisa esconder o que sente para caber em nenhum lugar. Estou aqui com você, no seu tempo, acolhendo cada palavra.';
  }
  return 'Obrigada por confiar isso a mim. Faz muito sentido você se sentir assim. Respire fundo — você deu um passo importante ao colocar para fora.';
}

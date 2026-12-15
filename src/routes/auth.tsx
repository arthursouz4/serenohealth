import { createFileRoute } from '@tanstack/react-router';
import { AuthScreen } from '@/sereno/auth/AuthScreen';

export const Route = createFileRoute('/auth')({
  head: () => ({ meta: [
    { title: 'Entrar ou criar conta — Sereno' },
    { name: 'description', content: 'Entre ou crie sua conta no Sereno, seu jardim de bem-estar emocional com a Flora.' },
    { property: 'og:title', content: 'Seu novo começo — Sereno' },
    { property: 'og:description', content: 'A Flora recebe você com carinho. Entre ou crie sua conta no Sereno.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: AuthScreen,
});
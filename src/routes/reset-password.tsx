import { createFileRoute } from '@tanstack/react-router';
import { ResetPasswordScreen } from '@/sereno/auth/ResetPasswordScreen';

export const Route = createFileRoute('/reset-password')({
  head: () => ({ meta: [
    { title: 'Renovar senha — Sereno' },
    { name: 'description', content: 'Recupere com segurança o acesso à sua conta Sereno e escolha uma nova senha.' },
    { property: 'og:title', content: 'Renove seu acesso — Sereno' },
    { property: 'og:description', content: 'Escolha uma nova senha para sua conta Sereno.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'robots', content: 'noindex' },
  ] }),
  component: ResetPasswordScreen,
});
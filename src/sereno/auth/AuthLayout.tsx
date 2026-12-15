import type { ReactNode } from 'react';
import { ClientOnly, Link } from '@tanstack/react-router';
import { ArrowLeft, Leaf } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { Flora3DCanvas } from '../components/Flora3DCanvas';
import { WhiteTulipEmblem } from '../components/TulipVisuals';

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <main className="sereno-auth min-h-svh bg-background text-foreground">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-6 sm:px-10">
          <Link to="/" className="flex items-center gap-2.5 text-primary" aria-label="Sereno, início">
            <WhiteTulipEmblem size={28} /><span className="font-headline text-2xl font-semibold">Sereno</span>
          </Link>
          <Link to="/" className="flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-primary"><ArrowLeft className="size-4" />Voltar ao jardim</Link>
        </header>
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 pb-12 pt-3 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:py-12">
          <section className="sereno-auth-welcome relative text-center lg:text-left" aria-label="Boas-vindas da Flora">
            <span className="mb-5 inline-flex items-center gap-2 text-xs font-medium text-secondary-foreground"><Leaf className="size-4" />Seu jardim interior</span>
            <h1 className="font-headline text-4xl font-medium leading-tight sm:text-5xl">Sereno<span className="mt-3 block font-headline text-2xl leading-relaxed text-primary sm:text-3xl">Um respiro.<br />Um novo começo.</span></h1>
            <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-muted-foreground lg:mx-0">Aqui, você pode ser quem é.<br />A Flora te recebe com carinho, no seu tempo.</p>
            <div className="sereno-auth-flora mx-auto mt-3 flex h-52 max-w-sm items-center justify-center sm:h-64 lg:mx-0 lg:h-80">
              <ClientOnly fallback={<div className="h-56 w-full" />}><Flora3DCanvas size="hero" expression="feliz" ariaLabel="Flora, a coelha com sua tulipa branca" /></ClientOnly>
            </div>
            <p className="font-headline text-sm italic text-secondary-foreground">“Todo cuidado começa com um pequeno passo.”</p>
          </section>
          <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="mx-auto w-full max-w-md" aria-label="Acesso ao Sereno">
            {children}
          </motion.section>
        </div>
        <footer className="px-6 pb-6 text-center text-xs text-muted-foreground">Feito para acolher. Não substitui acompanhamento profissional.</footer>
      </main>
    </MotionConfig>
  );
}
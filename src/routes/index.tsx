import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import App from "@/sereno/App";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sereno — Bem-estar Emocional" },
      {
        name: "description",
        content:
          "Um espaço acolhedor de diário emocional, respiração guiada, hábitos saudáveis, biblioteca educativa e desabafo seguro com a mascote Flora.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  // The app reads saved progress from the browser on first render, so it renders client-side only.
  return (
    <ClientOnly fallback={<div className="min-h-screen" aria-label="Carregando o Sereno" />}>
      <App />
    </ClientOnly>
  );
}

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
      { property: "og:title", content: "Sereno — Seu jardim de bem-estar emocional" },
      {
        property: "og:description",
        content:
          "Registre sentimentos, respire com a Flora e cultive pequenos cuidados em um espaço bonito, privado e acolhedor.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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

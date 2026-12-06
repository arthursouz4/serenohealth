import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FEATURED_ARTICLE,
  FEATURED_ARTICLE_IMAGE,
  LIBRARY_ARTICLES,
} from '../data/floraContent';
import type {
  ArticleCategory,
  EducationalArticle,
  MoodName,
} from '../types/flora';
import { moodToExpression } from './FloraCharacter';
import { FloraGuideCard } from './FloraGuideCard';
import { MaterialIcon, TulipDivider, WhiteTulipEmblem } from './TulipVisuals';

const CATEGORIES: ArticleCategory[] = [
  'Todos',
  'Ansiedade',
  'Sono',
  'Autoestima',
  'Mindfulness',
];

interface LibrarySearchBarProps {
  query: string;
  onChangeQuery: (value: string) => void;
}

export function LibrarySearchBar({
  query,
  onChangeQuery,
}: LibrarySearchBarProps) {
  return (
    <label className="w-full flex flex-col gap-1">
      <span className="sr-only">Buscar artigos e guias</span>
      <div className="relative flex items-center">
        <MaterialIcon
          name="search"
          className="text-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-4 pointer-events-none"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => onChangeQuery(e.target.value)}
          placeholder="Buscar artigos, guias ou temas..."
          className="w-full min-h-[48px] pl-11 pr-4 py-3 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-lg text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant sereno-card transition-colors focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-baby-blue-soft"
        />
      </div>
    </label>
  );
}

interface ConteudoScreenProps {
  searchQuery: string;
  currentMood: MoodName;
  bookmarkedIds: string[];
  onToggleBookmark: (articleId: string) => void;
}

export function ConteudoScreen({
  searchQuery,
  currentMood,
  bookmarkedIds,
  onToggleBookmark,
}: ConteudoScreenProps) {
  const [activeCategory, setActiveCategory] = useState<ArticleCategory>('Todos');
  const [selectedArticle, setSelectedArticle] =
    useState<EducationalArticle | null>(null);
  const [featuredImgFailed, setFeaturedImgFailed] = useState(false);

  useEffect(() => {
    if (!selectedArticle) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedArticle]);

  const recommendedArticle = useMemo(() => {
    if (currentMood === 'Ansiosa') return FEATURED_ARTICLE;
    if (currentMood === 'Cansada') {
      return (
        LIBRARY_ARTICLES.find((a) => a.id === 'higiene-do-sono') ??
        FEATURED_ARTICLE
      );
    }
    if (currentMood === 'Triste') {
      return (
        LIBRARY_ARTICLES.find((a) => a.id === 'autocompaixao-dias-dificeis') ??
        FEATURED_ARTICLE
      );
    }
    return (
      LIBRARY_ARTICLES.find((a) => a.id === 'respiracao-4-7-8') ??
      FEATURED_ARTICLE
    );
  }, [currentMood]);

  const filteredArticles = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return LIBRARY_ARTICLES.filter((article) => {
      const matchesCat =
        activeCategory === 'Todos' || article.category === activeCategory;
      const matchesQuery =
        !normalizedQuery ||
        article.title.toLowerCase().includes(normalizedQuery) ||
        article.summary.toLowerCase().includes(normalizedQuery) ||
        article.category.toLowerCase().includes(normalizedQuery);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const showFeatured = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchesCat =
      activeCategory === 'Todos' ||
      activeCategory === FEATURED_ARTICLE.category;
    const matchesQuery =
      !normalizedQuery ||
      FEATURED_ARTICLE.title.toLowerCase().includes(normalizedQuery) ||
      FEATURED_ARTICLE.summary.toLowerCase().includes(normalizedQuery) ||
      FEATURED_ARTICLE.category.toLowerCase().includes(normalizedQuery);
    return matchesCat && matchesQuery;
  }, [activeCategory, searchQuery]);

  return (
    <>
      <div className="flex flex-col gap-6">
        {/* Flora Curated Reading Suggestion */}
        <FloraGuideCard
          title="Sugestão da Flora"
          subtitle={`Para o seu momento (${currentMood})`}
          expression={moodToExpression(currentMood)}
          message={`Separei "${recommendedArticle.title}" pensando em como você está se sentindo hoje.`}
          action={{
            label: 'Abrir leitura recomendada',
            icon: 'menu_book',
            onClick: () => setSelectedArticle(recommendedArticle),
          }}
        />

        {/* Category Filter Chips */}
        <section
          aria-label="Categorias de conteúdo"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <motion.button
                key={category}
                type="button"
                whileTap={{ scale: 0.96 }}
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full font-label text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-baby-blue-soft dark:bg-dark-primary-container border border-light-primary dark:border-dark-primary text-light-on-primary-container dark:text-dark-on-primary-container shadow-xs'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-baby-blue-soft/70 dark:hover:bg-dark-surface-container'
                }`}
              >
                <span>{category}</span>
              </motion.button>
            );
          })}
        </section>

        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6">
          {/* Featured Guide */}
          {showFeatured && (
            <section
              aria-labelledby="featured-heading"
              className="lg:col-span-5"
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.99 }}
                onClick={() => setSelectedArticle(FEATURED_ARTICLE)}
                className="w-full text-left rounded-2xl bg-baby-blue-soft dark:bg-dark-primary-container border border-light-primary-container dark:border-dark-primary/40 p-4 flex flex-col gap-3 sereno-card transition-all duration-150 hover:-translate-y-0.5 hover:bg-light-primary-container/50 dark:hover:bg-dark-primary-container/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                {!featuredImgFailed ? (
                  <img
                    src={FEATURED_ARTICLE_IMAGE}
                    alt={FEATURED_ARTICLE.imageAlt ?? FEATURED_ARTICLE.title}
                    referrerPolicy="no-referrer"
                    onError={() => setFeaturedImgFailed(true)}
                    className="w-full h-36 lg:h-48 object-cover rounded-2xl border border-tulip-white dark:border-dark-outline-variant"
                  />
                ) : (
                  <div className="w-full h-36 lg:h-48 rounded-2xl bg-tulip-white border border-light-primary-container flex items-center justify-center text-light-primary">
                    <WhiteTulipEmblem size={36} />
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2 font-label text-label-sm text-light-on-primary-container dark:text-dark-on-primary-container">
                    <span>Guia em destaque</span>
                    <span className="tabular-nums">
                      {FEATURED_ARTICLE.readTime}
                    </span>
                  </div>
                  <h2
                    id="featured-heading"
                    className="font-title text-title-md text-light-on-primary-container dark:text-dark-on-primary-container text-balance"
                  >
                    {FEATURED_ARTICLE.title}
                  </h2>
                  <p className="font-body text-body-md text-light-on-primary-container dark:text-dark-on-primary-container text-pretty">
                    {FEATURED_ARTICLE.summary}
                  </p>
                </div>
              </motion.button>
            </section>
          )}

          {showFeatured && (
            <div className="lg:hidden">
              <TulipDivider />
            </div>
          )}

          {/* Articles List */}
          <section
            aria-labelledby="articles-heading"
            className={`flex flex-col gap-3 ${
              showFeatured ? 'lg:col-span-7' : 'lg:col-span-12'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h2
                id="articles-heading"
                className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
              >
                Leituras para o seu momento
              </h2>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {filteredArticles.length}{' '}
                {filteredArticles.length === 1 ? 'guia' : 'guias'}
              </span>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-6 text-center flex flex-col items-center gap-2 sereno-card">
                <MaterialIcon
                  name="menu_book"
                  className="text-[28px] text-light-primary dark:text-dark-primary"
                />
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Nenhum guia encontrado para essa busca. Experimente outro tema.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filteredArticles.map((article) => {
                  const isBookmarked = bookmarkedIds.includes(article.id);
                  return (
                    <article
                      key={article.id}
                      className="w-full rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex items-start gap-3 sereno-card transition-all duration-150 hover:-translate-y-0.5 hover:border-light-primary-container dark:hover:border-dark-primary/60"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedArticle(article)}
                        className="flex-1 min-w-0 flex items-start gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-xl"
                      >
                        <span
                          className={`inline-flex items-center justify-center w-11 h-11 rounded-2xl shrink-0 ${article.iconBgClass}`}
                          aria-hidden="true"
                        >
                          <MaterialIcon
                            name={article.icon}
                            className="text-[22px]"
                          />
                        </span>
                        <div className="flex-1 min-w-0 flex flex-col gap-1">
                          <div className="flex items-center gap-2 font-label text-label-sm">
                            <span className="text-light-primary dark:text-dark-primary">
                              {article.category}
                            </span>
                            <span
                              aria-hidden="true"
                              className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                            >
                              ·
                            </span>
                            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                              {article.readTime}
                            </span>
                          </div>
                          <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface text-balance">
                            {article.title}
                          </h3>
                          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                            {article.summary}
                          </p>
                        </div>
                      </button>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        aria-label={`Salvar artigo ${article.title}`}
                        aria-pressed={isBookmarked}
                        onClick={() => onToggleBookmark(article.id)}
                        className={`inline-flex items-center justify-center w-11 h-11 rounded-2xl shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                          isBookmarked
                            ? 'text-light-primary dark:text-dark-primary bg-baby-blue-soft dark:bg-dark-primary-container'
                            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-baby-blue-soft dark:hover:bg-dark-surface-container'
                        }`}
                      >
                        <MaterialIcon
                          name="bookmark"
                          filled={isBookmarked}
                          className="text-[22px]"
                        />
                      </motion.button>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedArticle(null)}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-sm p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reader-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-4 max-h-[88vh] overflow-y-auto shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 font-label text-label-sm text-light-primary dark:text-dark-primary">
                    <span>{selectedArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {selectedArticle.readTime}
                    </span>
                  </div>
                  <h2
                    id="reader-modal-title"
                    className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface text-balance"
                  >
                    {selectedArticle.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  aria-label="Fechar leitura"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-baby-blue-soft dark:hover:bg-dark-primary-container shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <MaterialIcon name="close" className="text-[20px]" />
                </button>
              </div>

              {selectedArticle.image && !featuredImgFailed && (
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.imageAlt ?? selectedArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-44 object-cover rounded-2xl border border-light-outline-variant dark:border-dark-outline-variant"
                />
              )}

              <div className="flex flex-col gap-3.5 font-body text-body-lg text-light-on-surface dark:text-dark-on-surface leading-relaxed">
                {selectedArticle.paragraphs.map((paragraph, i) => (
                  <p key={i} className="text-pretty">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="rounded-2xl bg-baby-blue-soft dark:bg-dark-primary-container border border-light-primary-container dark:border-dark-primary/40 p-4 flex items-start gap-3">
                <span
                  className="text-light-primary dark:text-dark-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <WhiteTulipEmblem size={20} />
                </span>
                <p className="font-body text-body-md text-light-on-primary-container dark:text-dark-on-primary-container text-pretty">
                  {selectedArticle.practiceTip}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onToggleBookmark(selectedArticle.id)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:bg-baby-blue-soft dark:hover:bg-dark-primary-container transition-colors whitespace-nowrap"
                >
                  <MaterialIcon
                    name="bookmark"
                    filled={bookmarkedIds.includes(selectedArticle.id)}
                    className="text-[20px] text-light-primary dark:text-dark-primary"
                  />
                  <span>
                    {bookmarkedIds.includes(selectedArticle.id)
                      ? 'Guia salvo'
                      : 'Salvar guia'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="min-h-[48px] px-6 py-2.5 rounded-2xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  Concluir leitura
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

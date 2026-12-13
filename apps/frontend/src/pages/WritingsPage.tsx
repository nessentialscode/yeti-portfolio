import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Header } from '../components/layout/Header';
import { NavigationDrawer } from '../components/layout/NavigationDrawer';
import { Footer } from '../components/layout/Footer';
import { usePageTransition } from '../context/PageTransitionContext';
import { ArticleItem } from '@lego/shared';
import { api } from '../services/api';
import { FALLBACK_ARTICLES } from '../data/fallbackArticles';

const CATEGORIES = [
  { key: 'all', num: '00', label: 'All', subtitle: 'COMPLETE ARCHIVE' },
  { key: 'research-paper', num: '01', label: 'Research Paper', subtitle: 'ACADEMIC & THEORETICAL' },
  { key: 'feature', num: '02', label: 'Feature', subtitle: 'LONGFORM JOURNALISM' },
  { key: 'essay', num: '03', label: 'Essay', subtitle: 'CRITICAL PERSPECTIVES' },
  { key: 'short-story', num: '04', label: 'Short Story', subtitle: 'NARRATIVE FICTION' },
  { key: 'poem', num: '05', label: 'Poem', subtitle: 'VERSE & LYRICS' }
] as const;

type CategoryKey = (typeof CATEGORIES)[number]['key'];

const FORMAT_LABELS_BY_ID: Record<string, string> = {
  'usual-dawn': 'EDITORIAL ESSAY',
  'imaginary-campus': 'CAMPUS MEMOIR',
  'rest-is-history-2023': 'FREE VERSE',
  'temporary-route': 'VERSE',
  monsoon: 'FREE VERSE',
  'labour-on-duty': 'SOCIAL VERSE',
  pendulum: 'PHILOSOPHICAL VERSE',
  'culinary-legacy-indian-arabian-cuisines': 'CRITICAL ESSAY',
  'grass-over-the-tomp': 'SHORT FICTION'
};

function getFormatLabel(article: ArticleItem): string {
  if (article.pdf || article.categoryKey === 'research-paper') return 'PDF RESEARCH';
  if (FORMAT_LABELS_BY_ID[article.id]) return FORMAT_LABELS_BY_ID[article.id];
  switch (article.categoryKey) {
    case 'feature':
      return 'FEATURE ESSAY';
    case 'essay':
      return 'CRITICAL ESSAY';
    case 'short-story':
      return 'SHORT FICTION';
    case 'poem':
      return 'FREE VERSE';
    default:
      return 'ARTICLE';
  }
}

function renderFormatIcon(categoryKey: ArticleItem['categoryKey']) {
  if (categoryKey === 'feature') {
    return (
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    );
  }
  if (categoryKey === 'poem') {
    return (
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    );
  }
  if (categoryKey === 'short-story') {
    return (
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    );
  }
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}

function getTitleBoldClass(categoryKey: ArticleItem['categoryKey']): string {
  switch (categoryKey) {
    case 'poem':
      return 'poem-title-bold';
    case 'essay':
      return 'essay-title-bold';
    case 'short-story':
      return 'short-story-title-bold';
    default:
      return '';
  }
}

export const WritingsPage: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [articles, setArticles] = useState<ArticleItem[]>(FALLBACK_ARTICLES);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);

  const { navigateWithCurtain } = usePageTransition();
  const archiveRef = useRef<HTMLElement | null>(null);
  const scrollThumbRef = useRef<HTMLDivElement | null>(null);
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const readerBodyRef = useRef<HTMLDivElement | null>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'writings. — Jasim / lego.';
    document.body.classList.add('page-writings');
    return () => {
      document.title = previousTitle;
      document.body.classList.remove('page-writings');
    };
  }, []);

  // Hydrate from NestJS backend API while keeping bundled fallback data resilient offline
  useEffect(() => {
    let active = true;
    api.getArticles()
      .then(data => {
        if (active && data && data.length > 0) {
          setArticles(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Synchronize live category counts from loaded articles
  const liveCounts = useMemo(() => {
    const counts: Record<CategoryKey, number> = {
      all: articles.length,
      'research-paper': 0,
      feature: 0,
      essay: 0,
      'short-story': 0,
      poem: 0
    };
    articles.forEach(a => {
      if (a.categoryKey in counts && a.categoryKey !== 'all') {
        counts[a.categoryKey]++;
      }
    });
    return counts;
  }, [articles]);

  // Filter articles based on activeCategory and searchQuery
  const filteredArticles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return articles.filter(article => {
      const matchesCategory = activeCategory === 'all' || article.categoryKey === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;

      const plainContent = article.content.replace(/<[^>]+>/g, ' ');
      const searchable = `${article.title} ${article.titleEn || ''} ${article.excerpt} ${article.category} ${plainContent}`.toLowerCase();
      return searchable.includes(q);
    });
  }, [articles, activeCategory, searchQuery]);

  const activeCategoryMeta = useMemo(
    () => CATEGORIES.find(c => c.key === activeCategory) || CATEGORIES[0],
    [activeCategory]
  );

  // Sync native modal <dialog> state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedArticle) {
      if (!dialog.open) {
        dialog.showModal();
      }
      if (readerBodyRef.current) {
        readerBodyRef.current.scrollTop = 0;
      }
      closeBtnRef.current?.focus({ preventScroll: true });
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedArticle]);

  // Scroll indicator track lane sync
  useEffect(() => {
    const updateThumb = () => {
      const thumb = scrollThumbRef.current;
      const track = scrollTrackRef.current;
      if (!thumb || !track) return;

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        thumb.style.top = '0px';
        return;
      }

      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      const trackHeight = Math.max(track.clientHeight - thumb.clientHeight, 0);
      thumb.style.top = `${progress * trackHeight}px`;
    };

    window.addEventListener('scroll', updateThumb, { passive: true });
    window.addEventListener('resize', updateThumb);
    updateThumb();

    return () => {
      window.removeEventListener('scroll', updateThumb);
      window.removeEventListener('resize', updateThumb);
    };
  }, [filteredArticles.length]);

  const scrollToArchive = () => {
    archiveRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % CATEGORIES.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + CATEGORIES.length) % CATEGORIES.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = CATEGORIES.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveCategory(CATEGORIES[nextIdx].key);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const isPointerOutsideDrawer = (e: React.PointerEvent<HTMLDialogElement>) => {
    const drawer = drawerRef.current;
    if (!drawer) return false;
    const rect = drawer.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const isArabicModal = selectedArticle?.language === 'Arabic';
  const isPoemModal = selectedArticle?.categoryKey === 'poem';

  return (
    <>
      {/* Right Fixed Architectural Scroll Indicator */}
      <aside className="page-scroll-indicator" aria-label="Page Scroll Track">
        <button
          type="button"
          className="scroll-arrow-btn"
          id="scrollUpBtn"
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          &#9650;
        </button>
        <div className="scroll-track-lane" id="scrollTrackLane" ref={scrollTrackRef}>
          <div className="scroll-thumb-pill" id="scrollThumbIndicator" ref={scrollThumbRef} />
        </div>
        <button
          type="button"
          className="scroll-arrow-btn"
          id="scrollDownBtn"
          onClick={scrollToArchive}
          aria-label="Scroll to archive"
        >
          &#9660;
        </button>
      </aside>

      <div className="site-container">
        {/* 12-Column Architectural Background Grid Lines */}
        <div className="architectural-grid-overlay" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} />
          ))}
        </div>

        <Header onOpenMenu={() => setMenuOpen(true)} />

        <main>
          {/* WRITINGS HERO SECTION */}
          <section className="writings-hero-section" aria-label="Writings Title Hero">
            <div className="writings-hero-topbar">
              <span className="writings-hero-eyebrow">ESSAYS, PAPERS &amp; RESEARCH</span>
              <span className="writings-hero-meta">
                {String(liveCounts.all).padStart(2, '0')} PUBLICATIONS &bull; 2023&ndash;2026
              </span>
            </div>

            <div className="writings-hero-center">
              <h1 className="writings-hero-title">writings.</h1>
              <p className="writings-hero-subtitle">
                A curated archive of academic research, socio-religious inquiries, free verse poetry, and reflective essays.
              </p>
            </div>

            <div className="writings-hero-bottombar">
              <button
                type="button"
                onClick={() => navigateWithCurtain('/')}
                className="writings-back-link"
              >
                <span aria-hidden="true">&larr;</span>
                <span>BACK TO PORTFOLIO</span>
              </button>

              <button
                type="button"
                className="writings-scroll-prompt"
                id="writingsScrollPrompt"
                onClick={scrollToArchive}
                aria-label="Scroll to writings index"
              >
                <span>EXPLORE ARCHIVE</span>
                <span aria-hidden="true">&darr;</span>
              </button>
            </div>
          </section>

          {/* ARCHIVE CONTROLS & ARTICLE FEED SECTION */}
          <section className="writings-archive-section" id="writingsArchive" ref={archiveRef} aria-label="Articles Directory">
            {/* DISTINCTIVE CATEGORY COLUMNS BAR (6 Columns) */}
            <div className="writings-columns-bar" role="tablist" aria-label="Writings category columns">
              {CATEGORIES.map((cat, idx) => {
                const isActive = activeCategory === cat.key;
                const count = liveCounts[cat.key] || 0;
                return (
                  <button
                    key={cat.key}
                    ref={el => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    className={`writings-column-tab ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveCategory(cat.key)}
                    onKeyDown={e => handleTabKeyDown(e, idx)}
                  >
                    <div className="col-top-meta">
                      <span className="col-num">{cat.num}</span>
                      <span className="col-count-pill">{String(count).padStart(2, '0')}</span>
                    </div>
                    <div className="col-body">
                      <span className="col-title">{cat.label}</span>
                      <span className="col-subtitle">{cat.subtitle}</span>
                    </div>
                    <span className="col-indicator" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            {/* SUB-BAR: Active Column Status & Search */}
            <div className="archive-sub-bar">
              <div className="archive-status-wrap" aria-live="polite">
                <span className="status-indicator-dot" aria-hidden="true" />
                <span className="archive-status-label" id="archiveStatusLabel">
                  ACTIVE COLUMN: <strong id="activeCategoryName">{activeCategoryMeta.label.toUpperCase()}</strong> &bull;{' '}
                  <span id="activeCategoryCount">{String(filteredArticles.length).padStart(2, '0')}</span>{' '}
                  {filteredArticles.length === 1 ? 'PUBLICATION' : 'PUBLICATIONS'}
                </span>
              </div>

              <search className="archive-search-box">
                <label htmlFor="writingsSearchInput" className="visually-hidden">
                  Search writings by title, subject, or content
                </label>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="search"
                  id="writingsSearchInput"
                  placeholder="Filter articles by keyword..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear-btn"
                    id="searchClearBtn"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    &times;
                  </button>
                )}
              </search>
            </div>

            {/* ARTICLES DIRECTORY OR EMPTY STATES */}
            {filteredArticles.length > 0 ? (
              <div className="articles-table" id="articlesTable">
                {filteredArticles.map(article => {
                  const isArabic = article.language === 'Arabic';
                  const titleBoldClass = getTitleBoldClass(article.categoryKey);
                  return (
                    <article
                      key={article.id}
                      className="article-row-item"
                      data-category={article.categoryKey}
                      data-article-id={article.id}
                      onClick={() => setSelectedArticle(article)}
                    >
                      <div className="article-index-col">
                        <span className="article-num">{article.index}</span>
                      </div>

                      <div className="article-meta-col">
                        <span className="article-date">{article.date}</span>
                        <span className="article-tag">{article.category}</span>
                        <span className="article-read-time">{article.readTime}</span>
                        <span className="article-format-tag">
                          {renderFormatIcon(article.categoryKey)}
                          {getFormatLabel(article)}
                        </span>
                      </div>

                      <div
                        className={`article-content-col ${isArabic ? 'article-arabic-col' : ''}`}
                        lang={isArabic ? 'ar' : 'en'}
                        dir={isArabic ? 'rtl' : undefined}
                      >
                        <h2
                          className={`article-title ${isArabic ? 'article-arabic-title' : ''} ${titleBoldClass}`}
                          dangerouslySetInnerHTML={{ __html: article.titleHtml || article.title }}
                        />
                        <p className={`article-excerpt ${isArabic ? 'article-arabic-excerpt' : ''}`}>
                          {article.excerpt}
                        </p>
                        {article.titleEn && (
                          <div className="article-translation-sub" lang="en" dir="ltr">
                            <span className="translation-label">ENGLISH TITLE:</span>
                            <span className="translation-text">
                              {article.titleEn} &bull; Darul Uloom Islamic Dawa College / Darul Huda Islamic University
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="article-action-col">
                        <button
                          type="button"
                          className="read-article-btn"
                          onClick={e => {
                            e.stopPropagation();
                            setSelectedArticle(article);
                          }}
                          aria-label={`Read: ${article.title}`}
                        >
                          <span>READ.</span>
                          <span aria-hidden="true">&rarr;</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : searchQuery.trim() ? (
              <div className="empty-search-state" id="emptySearchState">
                <div className="empty-search-inner">
                  <p className="empty-search-text">
                    No articles matched your query &ldquo;<span id="searchQueryEcho">{searchQuery}</span>&rdquo;
                  </p>
                  <button
                    type="button"
                    className="empty-search-reset-btn"
                    id="resetSearchBtn"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                    }}
                  >
                    RESET SEARCH &amp; FILTER
                  </button>
                </div>
              </div>
            ) : (
              <div className="empty-column-state" id="emptyColumnState">
                <div className="empty-column-inner">
                  <div className="empty-column-badge">
                    <span className="empty-pulse-dot" aria-hidden="true" />
                    <span>SECTION READY FOR CONTENT</span>
                  </div>
                  <h2 className="empty-column-heading">
                    No entries in <span className="empty-category-target">{activeCategoryMeta.label}</span> yet
                  </h2>
                  <p className="empty-column-desc">
                    This publication column is created and ready to receive writings. When content is supplied, it will be published with full reader view and PDF documents.
                  </p>
                  <div className="empty-column-actions">
                    <button
                      type="button"
                      className="empty-nav-action-btn"
                      onClick={() => setActiveCategory('research-paper')}
                    >
                      <span>VIEW RESEARCH PAPERS ({String(liveCounts['research-paper']).padStart(2, '0')})</span>
                      <span aria-hidden="true">&rarr;</span>
                    </button>
                    <button
                      type="button"
                      className="empty-nav-action-btn btn-secondary"
                      onClick={() => setActiveCategory('all')}
                    >
                      <span>VIEW ALL ({String(liveCounts.all).padStart(2, '0')})</span>
                      <span aria-hidden="true">&rarr;</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>
        </main>

        <Footer />
        <NavigationDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>

      {/* FULL ARTICLE READER MODAL */}
      <dialog
        ref={dialogRef}
        className="reader-modal"
        id="readerModal"
        aria-labelledby="readerArticleTitle"
        onClose={() => setSelectedArticle(null)}
        onPointerDown={e => {
          pressedOutsideRef.current = isPointerOutsideDrawer(e);
        }}
        onPointerUp={e => {
          if (pressedOutsideRef.current && isPointerOutsideDrawer(e)) {
            setSelectedArticle(null);
          }
          pressedOutsideRef.current = false;
        }}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="reader-drawer" ref={drawerRef}>
          <div className="reader-header">
            <span className="reader-category-pill" id="readerCategoryPill">
              {selectedArticle?.category}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              className="reader-close-btn"
              id="readerClose"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close essay viewer"
            >
              &times; CLOSE [ESC]
            </button>
          </div>
          <div className="reader-body-scroll" ref={readerBodyRef}>
            <h1
              className={`reader-article-title ${isArabicModal ? 'article-arabic-title' : ''} ${isPoemModal ? 'is-poem-title' : ''}`}
              id="readerArticleTitle"
              dir={isArabicModal ? 'rtl' : 'ltr'}
              lang={isArabicModal ? 'ar' : 'en'}
              dangerouslySetInnerHTML={{ __html: selectedArticle?.titleHtml || selectedArticle?.title || '' }}
            />
            <div className={`reader-meta-row ${isPoemModal ? 'is-poem-meta' : ''}`}>
              <span id="readerArticleDate">{selectedArticle?.date}</span>
              <span>&bull;</span>
              <span id="readerArticleReadTime">{selectedArticle?.readTime}</span>
              <span>&bull;</span>
              <span>BY JASIM</span>
            </div>
            <div
              className="reader-prose"
              id="readerProseBody"
              dir={isArabicModal ? 'rtl' : 'ltr'}
              lang={isArabicModal ? 'ar' : 'en'}
              dangerouslySetInnerHTML={{ __html: selectedArticle?.content || '' }}
            />
          </div>
        </div>
      </dialog>
    </>
  );
};

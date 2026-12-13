import React, { useState, useEffect, useRef } from 'react';
import { Header } from '../components/layout/Header';
import { NavigationDrawer } from '../components/layout/NavigationDrawer';
import { Footer } from '../components/layout/Footer';
import { usePageTransition } from '../context/PageTransitionContext';
import { ProjectItem } from '@lego/shared';
import { api } from '../services/api';

const FALLBACK_WEB_PROJECTS: ProjectItem[] = [
  {
    id: 'dento-care',
    num: '01',
    name: 'dento-care',
    title: 'Dento Care Dental Clinic',
    category: 'HEALTHCARE & DENTAL CLINIC',
    liveUrl: 'https://www.dentocareofficial.com',
    displayUrl: 'https://www.dentocareofficial.com',
    githubUrl: 'https://github.com/nessentialscode/dento-care.git',
    mobileImg: '/assets/projects/fullpage/dentocare_mobile_full.png',
    desktopImg: '/assets/projects/fullpage/dentocare_desktop_full.png',
    tags: ['HEALTHCARE', 'DENTAL CLINIC', 'UI/UX DESIGN', 'NEXT.JS', 'TAILWIND', 'RESPONSIVE'],
    description: 'Comprehensive dental clinic web platform featuring instant appointment scheduling, interactive service catalog, emergency care information, and treatment showcase.',
    problem: 'Traditional dental clinic patients often struggle with opaque pricing, cumbersome phone-only scheduling, and lack of visual clarity regarding dental procedures.',
    solution: 'Engineered a modern web portal featuring instantaneous digital appointment booking, categorized treatment cards, transparent service information, and direct WhatsApp triage.',
    architecture: [
      'Next.js framework for fast server-side rendering and search engine indexation.',
      'Mobile-first responsive layout tailored for fast smartphone scheduling.',
      'Accessible keyboard-navigable forms and WCAG AA contrast compliance.',
      'Optimized lightweight asset delivery with Vercel Edge caching.'
    ]
  },
  {
    id: 'smile-dentos',
    num: '02',
    name: 'Smile-Dentos',
    title: 'Smile Dentos Family Dental Care',
    category: 'FAMILY DENTAL CLINIC',
    liveUrl: 'https://www.smiledentos.com',
    displayUrl: 'https://www.smiledentos.com',
    githubUrl: 'https://github.com/nessentialscode/Smile_Dentos.git',
    mobileImg: '/assets/projects/fullpage/smiledentos_mobile_full.png',
    desktopImg: '/assets/projects/fullpage/smiledentos_desktop_full.png',
    tags: ['DENTAL CARE', 'RESPONSIVE WEB', 'APPOINTMENTS', 'LOCAL BUSINESS', 'MODERN CSS'],
    description: 'Modern family dental care portal with online booking, doctor profiles, multi-branch clinic information, and direct WhatsApp consultation integration.',
    problem: 'Multi-branch dental practices require effortless location switching, branch-specific working hours, and doctor credentials to foster patient trust.',
    solution: 'Designed an approachable, clean brand interface highlighting specialized orthodontic and paediatric dental care with localized contact channels.',
    architecture: [
      'Pure vanilla web performance with high Lighthouse scores and zero framework overhead.',
      'Interactive branch selector with Google Maps directions integration.',
      'WhatsApp direct deep-linking for zero-friction consultation requests.',
      'Full semantic schema markup for local dental clinic SEO visibility.'
    ]
  },
  {
    id: 'al-shahama',
    num: '03',
    name: 'al-shahama-eye-hospital',
    title: 'Al Shahama Eye Hospital',
    category: 'OPHTHALMOLOGY & MEDICAL',
    liveUrl: 'https://al-shahama-eye-hospital.vercel.app/',
    displayUrl: 'https://al-shahama-eye-hospital.vercel.app/',
    githubUrl: 'https://github.com/nessentialscode/al-shahama-eye-hospital.git',
    mobileImg: '/assets/projects/fullpage/alshahama_mobile_full.png',
    desktopImg: '/assets/projects/fullpage/alshahama_desktop_full.png',
    tags: ['MEDICAL', 'OPHTHALMOLOGY', 'CLINICAL SERVICES', 'VERCEL', 'HIGH ACCESSIBILITY'],
    description: 'Advanced ophthalmology and eye care hospital website with department directories, specialist ophthalmologist profiles, diagnostic equipment guides, and clinical inquiry channels.',
    problem: 'Specialized eye hospitals require high-contrast readability, accessible typography for visually impaired visitors, and comprehensive clinical technology explanations.',
    solution: 'Crafted an accessible, medically rigorous digital presence detailing cataract, retina, glaucoma, and paediatric ophthalmic care with seamless appointment dispatch.',
    architecture: [
      'High-contrast clinical palette tailored for optimal visual legibility.',
      'Comprehensive doctor directories with qualifications and surgical specialties.',
      'Continuous deployment via Vercel Edge with zero downtime updates.',
      'Structured accessibility audit passed for screen readers and magnification.'
    ]
  },
  {
    id: 'naturals-salon',
    num: '04',
    name: 'naturals-salon',
    title: 'Naturals Salon & Spa',
    category: 'BEAUTY & WELLNESS PLATFORM',
    liveUrl: 'https://naturals-salon-theta.vercel.app/',
    displayUrl: 'https://naturals-salon-theta.vercel.app/',
    githubUrl: 'https://github.com/nessentialscode/naturals-salon.git',
    mobileImg: '/assets/projects/fullpage/naturals_mobile_full.png',
    desktopImg: '/assets/projects/fullpage/naturals_desktop_full.png',
    tags: ['BEAUTY & SALON', 'SKINCARE', 'EDITORIAL DESIGN', 'CONSULTATION', 'HIGH FASHION'],
    description: 'Editorial luxury beauty and aesthetic skincare clinic platform with personalized treatment plans, consultation booking, bridal packages, and modern typography.',
    problem: 'Aesthetic salons and premium spas struggle to stand out among generic booking templates and lack editorial, magazine-grade visual storytelling.',
    solution: 'Engineered a high-fashion, typography-driven website layout showcasing aesthetic bridal transformations, treatment menus, and seasonal beauty packages.',
    architecture: [
      'Editorial magazine layout with fluid type scales and luxury whitespace rhythm.',
      'Interactive visual treatment catalog with price breakdowns and duration guides.',
      'Smooth scroll interactions and responsive image loading pipeline.',
      'Direct WhatsApp and Instagram consultation booking triggers.'
    ]
  }
];

type ViewMode = 'split' | 'desktop' | 'mobile';

export const WebDevPage: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [projects, setProjects] = useState<ProjectItem[]>(FALLBACK_WEB_PROJECTS);
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [isSwitching, setIsSwitching] = useState(false);

  const { navigateWithCurtain } = usePageTransition();

  const mobileViewportRef = useRef<HTMLDivElement | null>(null);
  const desktopViewportRef = useRef<HTMLDivElement | null>(null);

  const [mobileProgress, setMobileProgress] = useState(0);
  const [desktopProgress, setDesktopProgress] = useState(0);

  const [mobileAutoScroll, setMobileAutoScroll] = useState(false);
  const [desktopAutoScroll, setDesktopAutoScroll] = useState(false);

  useEffect(() => {
    document.body.classList.add('page-webdev');
    return () => {
      document.body.classList.remove('page-webdev');
    };
  }, []);

  useEffect(() => {
    api.getProjects()
      .then(data => {
        if (data && data.length > 0) {
          setProjects(data);
        }
      })
      .catch(() => {});
  }, []);

  const project = projects[activeIdx] || projects[0];

  const handleSelectTab = (idx: number) => {
    if (idx === activeIdx) return;
    setIsSwitching(true);
    setMobileAutoScroll(false);
    setDesktopAutoScroll(false);

    setTimeout(() => {
      setActiveIdx(idx);
      setIsSwitching(false);
      if (mobileViewportRef.current) mobileViewportRef.current.scrollTop = 0;
      if (desktopViewportRef.current) desktopViewportRef.current.scrollTop = 0;
    }, 180);
  };

  // Scroll listeners to update progress bars
  const handleMobileScroll = () => {
    const el = mobileViewportRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) return setMobileProgress(0);
    setMobileProgress(Math.min(Math.max(el.scrollTop / maxScroll, 0), 1));
  };

  const handleDesktopScroll = () => {
    const el = desktopViewportRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) return setDesktopProgress(0);
    setDesktopProgress(Math.min(Math.max(el.scrollTop / maxScroll, 0), 1));
  };

  // Auto-scroll animation effects
  useEffect(() => {
    if (!mobileAutoScroll) return;
    let animId: number;
    const step = () => {
      const el = mobileViewportRef.current;
      if (el) {
        el.scrollTop += 1.5;
        if (el.scrollTop >= el.scrollHeight - el.clientHeight - 2) {
          el.scrollTop = 0;
        }
      }
      animId = requestAnimationFrame(step);
    };
    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [mobileAutoScroll]);

  useEffect(() => {
    if (!desktopAutoScroll) return;
    let animId: number;
    const step = () => {
      const el = desktopViewportRef.current;
      if (el) {
        el.scrollTop += 1.8;
        if (el.scrollTop >= el.scrollHeight - el.clientHeight - 2) {
          el.scrollTop = 0;
        }
      }
      animId = requestAnimationFrame(step);
    };
    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [desktopAutoScroll]);

  return (
    <div className="site-container page-webdev">
      <Header onOpenMenu={() => setMenuOpen(true)} />

      <main>
        {/* WEBDEV HERO HEADER */}
        <section className="webdev-hero-section">
          <div className="webdev-hero-bar">
            <div className="webdev-hero-title-box">
              <span className="section-eyebrow">PORTFOLIO ARCHIVE</span>
              <h1 className="webdev-main-title">web development.</h1>
              <p className="webdev-subtitle">
                Interactive dual-viewport showcase of full-length production applications and technical case studies.
              </p>
            </div>
            <div className="webdev-back-link-box">
              <button
                onClick={() => navigateWithCurtain('/')}
                className="back-to-home-btn"
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
              >
                <span>&larr; BACK TO PORTFOLIO</span>
              </button>
            </div>
          </div>

          {/* PROJECT TABS BAR */}
          <div className="webdev-tabs-bar" role="tablist" aria-label="Web Development Builds">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                role="tab"
                aria-selected={idx === activeIdx}
                className={`webdev-project-tab ${idx === activeIdx ? 'is-active' : ''}`}
                onClick={() => handleSelectTab(idx)}
              >
                <span className="tab-num">{p.num}</span>
                <span className="tab-name">{p.name}</span>
              </button>
            ))}
          </div>

          {/* VIEW MODE CONTROLS */}
          <div className="webdev-controls-bar">
            <div className="view-mode-group">
              <span className="controls-label">VIEWPORT MODE:</span>
              <button
                className={`view-mode-btn ${viewMode === 'split' ? 'is-active' : ''}`}
                onClick={() => setViewMode('split')}
              >
                SPLIT DUAL
              </button>
              <button
                className={`view-mode-btn ${viewMode === 'desktop' ? 'is-active' : ''}`}
                onClick={() => setViewMode('desktop')}
              >
                DESKTOP PRIMARY
              </button>
              <button
                className={`view-mode-btn ${viewMode === 'mobile' ? 'is-active' : ''}`}
                onClick={() => setViewMode('mobile')}
              >
                MOBILE PRIMARY
              </button>
            </div>
          </div>
        </section>

        {/* DUAL MOCKUP STAGE */}
        <section className="webdev-stage-section">
          <div
            className={`webdev-mockups-stage view-mode-${viewMode} ${isSwitching ? 'is-switching' : ''}`}
            id="webdevStage"
          >
            {/* MOBILE MOCKUP FRAME */}
            <div className="mockup-column mockup-mobile-col">
              <div className="mockup-device-header">
                <span className="device-tag">MOBILE VIEWPORT &bull; 390px</span>
                <div className="mockup-action-buttons">
                  <button
                    className="mockup-btn"
                    onClick={() => {
                      if (mobileViewportRef.current) mobileViewportRef.current.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    title="Scroll to Top"
                  >
                    &uarr; TOP
                  </button>
                  <button
                    className="mockup-btn"
                    onClick={() => {
                      if (mobileViewportRef.current)
                        mobileViewportRef.current.scrollTo({
                          top: mobileViewportRef.current.scrollHeight,
                          behavior: 'smooth'
                        });
                    }}
                    title="Scroll to End"
                  >
                    &darr; END
                  </button>
                  <button
                    className={`mockup-btn ${mobileAutoScroll ? 'is-active' : ''}`}
                    onClick={() => setMobileAutoScroll(!mobileAutoScroll)}
                    title="Toggle Auto Scroll"
                  >
                    {mobileAutoScroll ? 'PAUSE' : 'AUTO &darr;'}
                  </button>
                </div>
              </div>

              <div className="mobile-phone-stage-wrapper">
                <div className="phone-hardware-frame">
                  <div className="phone-speaker-notch" />
                  <div
                    className="phone-screen-scroll-viewport"
                    ref={mobileViewportRef}
                    onScroll={handleMobileScroll}
                  >
                    <img
                      src={project.mobileImg}
                      alt={`${project.name} mobile full capture`}
                      className="full-capture-img"
                    />
                  </div>
                  <div className="phone-home-bar" />
                </div>
              </div>

              {/* Progress bar */}
              <div className="scroll-progress-lane">
                <div
                  className="scroll-progress-fill"
                  style={{ width: `${Math.round(mobileProgress * 100)}%` }}
                />
              </div>
            </div>

            {/* DESKTOP BROWSER FRAME */}
            <div className="mockup-column mockup-desktop-col">
              <div className="mockup-device-header">
                <div className="browser-header-top">
                  <div className="browser-traffic-dots">
                    <span className="dot dot-red" />
                    <span className="dot dot-yellow" />
                    <span className="dot dot-green" />
                  </div>
                  <div className="browser-url-bar">
                    <svg className="lock-icon" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="url-text-link"
                    >
                      {project.displayUrl}
                    </a>
                  </div>
                  <span className="device-tag">DESKTOP VIEWPORT &bull; 1440px</span>
                </div>

                <div className="mockup-action-buttons" style={{ marginTop: '0.5rem' }}>
                  <button
                    className="mockup-btn"
                    onClick={() => {
                      if (desktopViewportRef.current) desktopViewportRef.current.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    title="Scroll to Top"
                  >
                    &uarr; TOP
                  </button>
                  <button
                    className="mockup-btn"
                    onClick={() => {
                      if (desktopViewportRef.current)
                        desktopViewportRef.current.scrollTo({
                          top: desktopViewportRef.current.scrollHeight,
                          behavior: 'smooth'
                        });
                    }}
                    title="Scroll to End"
                  >
                    &darr; END
                  </button>
                  <button
                    className={`mockup-btn ${desktopAutoScroll ? 'is-active' : ''}`}
                    onClick={() => setDesktopAutoScroll(!desktopAutoScroll)}
                    title="Toggle Auto Scroll"
                  >
                    {desktopAutoScroll ? 'PAUSE' : 'AUTO &darr;'}
                  </button>
                </div>
              </div>

              <div className="desktop-browser-stage-wrapper">
                <div
                  className="browser-viewport-scroll"
                  ref={desktopViewportRef}
                  onScroll={handleDesktopScroll}
                >
                  <img
                    src={project.desktopImg}
                    alt={`${project.name} desktop full layout capture`}
                    className="full-capture-img"
                  />
                </div>
              </div>

              {/* Progress bar */}
              <div className="scroll-progress-lane">
                <div
                  className="scroll-progress-fill"
                  style={{ width: `${Math.round(desktopProgress * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* CASE STUDY SECTION */}
        <section className="webdev-case-study-section">
          <div className="case-study-meta-row">
            <div className="case-header-info">
              <div className="case-pills-wrap">
                <span className="active-index-pill">{project.num}</span>
                <span className="active-category-pill">{project.category}</span>
              </div>
              <h2 className="case-project-title">{project.title}</h2>
              <p className="case-project-desc">{project.description}</p>
            </div>

            <div className="case-links-wrap">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="showcase-action-btn btn-visit"
              >
                <span>VISIT LIVE WEBSITE</span>
                <span className="btn-arrow">&nearr;</span>
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="showcase-action-btn btn-github"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>GITHUB REPO</span>
                <span className="btn-arrow">&nearr;</span>
              </a>
            </div>
          </div>

          <div className="case-study-details-grid">
            <div className="case-column">
              <span className="case-column-eyebrow">THE CHALLENGE</span>
              <h3 className="case-column-title">Problem Space</h3>
              <p className="case-column-text">{project.problem}</p>
            </div>

            <div className="case-column">
              <span className="case-column-eyebrow">THE ARCHITECTURE</span>
              <h3 className="case-column-title">Engineering Highlights</h3>
              <ul className="case-arch-list">
                {project.architecture?.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="case-column">
              <span className="case-column-eyebrow">THE OUTCOME</span>
              <h3 className="case-column-title">Engineered Solution</h3>
              <p className="case-column-text">{project.solution}</p>
              <div className="case-tags-wrap" style={{ marginTop: '1.5rem' }}>
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="tag-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <NavigationDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
};

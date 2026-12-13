import React, { useState, useEffect } from 'react';
import { ProjectItem } from '@lego/shared';
import { api } from '../../services/api';
import { usePageTransition } from '../../context/PageTransitionContext';

const FALLBACK_PROJECTS: ProjectItem[] = [
  {
    id: 'dento-care',
    num: '01',
    name: 'dento-care',
    title: 'Dento Care Dental Clinic',
    category: 'HEALTHCARE & DENTAL CLINIC',
    liveUrl: 'https://www.dentocareofficial.com',
    displayUrl: 'https://www.dentocareofficial.com',
    githubUrl: 'https://github.com/nessentialscode/dento-care.git',
    mobileImg: '/assets/projects/dentocare_mobile.jpg',
    desktopImg: '/assets/projects/dentocare_desktop.png',
    tags: ['HEALTHCARE', 'DENTAL CLINIC', 'UI/UX DESIGN', 'NEXT.JS'],
    description: 'Comprehensive dental clinic web platform featuring instant appointment scheduling, interactive service catalog, and treatment showcase.'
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
    mobileImg: '/assets/projects/smiledentos_mobile.jpg',
    desktopImg: '/assets/projects/smiledentos_desktop.png',
    tags: ['DENTAL CARE', 'RESPONSIVE WEB', 'APPOINTMENTS', 'LOCAL BUSINESS'],
    description: 'Modern family dental care portal with online booking, doctor profiles, multi-branch information, and direct WhatsApp integration.'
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
    mobileImg: '/assets/projects/alshahama_mobile.jpg',
    desktopImg: '/assets/projects/alshahama_desktop.jpg',
    tags: ['MEDICAL', 'EYE HOSPITAL', 'CLINICAL SERVICES', 'VERCEL'],
    description: 'Advanced ophthalmology and eye care hospital website with department directories, specialist profiles, and surgical technology guides.'
  },
  {
    id: 'naturals-salon',
    num: '04',
    name: 'naturals-salon',
    title: 'Naturals Salon',
    category: 'BEAUTY & WELLNESS PLATFORM',
    liveUrl: 'https://naturals-salon-theta.vercel.app/',
    displayUrl: 'https://naturals-salon-theta.vercel.app/',
    githubUrl: 'https://github.com/nessentialscode/naturals-salon.git',
    mobileImg: '/assets/projects/naturals_mobile.jpg',
    desktopImg: '/assets/projects/naturals_desktop.png',
    tags: ['BEAUTY & SALON', 'SKINCARE', 'EDITORIAL DESIGN', 'CONSULTATION'],
    description: 'Editorial beauty and aesthetic skincare clinic platform with personalized treatment plans, consultation booking, and modern typography.'
  }
];

export const SelectedProjectsSection: React.FC = () => {
  const [projects, setProjects] = useState<ProjectItem[]>(FALLBACK_PROJECTS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSwitching, setIsSwitching] = useState(false);
  const { navigateWithCurtain } = usePageTransition();

  useEffect(() => {
    api.getProjects()
      .then(data => {
        if (data && data.length > 0) {
          setProjects(data);
        }
      })
      .catch(err => {
        console.warn('Could not load projects from API, using fallback data:', err);
      });
  }, []);

  const handleSelect = (idx: number) => {
    if (idx === activeIndex) return;
    setIsSwitching(true);
    setTimeout(() => {
      setActiveIndex(idx);
      setIsSwitching(false);
    }, 180);
  };

  const handlePrev = () => {
    const nextIdx = (activeIndex - 1 + projects.length) % projects.length;
    handleSelect(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % projects.length;
    handleSelect(nextIdx);
  };

  const activeProject = projects[activeIndex] || projects[0];

  return (
    <section className="works-section" id="works" aria-label="Selected Projects">
      {/* SECTION TITLE BAR */}
      <div className="works-header-bar">
        <div className="works-header-title-box">
          <span className="section-eyebrow">SELECTED</span>
          <h2 className="works-main-title">projects.</h2>
        </div>
        <div
          className="works-header-indicator"
          aria-hidden="true"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ cursor: 'pointer' }}
        >
          <span className="scroll-arrow">&#9650;</span>
        </div>
      </div>

      {/* INTERACTIVE SHOWCASE STAGE */}
      <div className="projects-showcase-stage" id="projectsShowcaseStage">
        {/* 4 MOBILE MODE PREVIEWS: 2 on top, 2 under both aligned */}
        <div className="mobile-devices-grid" role="tablist" aria-label="Projects mobile view selection">
          {projects.map((proj, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={proj.id}
                className={`project-mobile-column ${isActive ? 'is-active' : ''}`}
                id={`projectTab-${idx}`}
                role="tab"
                aria-selected={isActive}
                aria-controls="centralDesktopPanel"
                onClick={() => handleSelect(idx)}
                aria-label={`Select Project ${proj.num}: ${proj.name}`}
              >
                <div className="mobile-phone-device">
                  <div className="device-speaker-notch" aria-hidden="true" />
                  <div className="device-screen-wrap">
                    <img
                      src={proj.mobileImg}
                      alt={`${proj.name} mobile preview`}
                      className="device-screen-img"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                  <div className="device-home-indicator" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>

        {/* DOMINANT DESKTOP PREVIEW AREA */}
        <div className="central-desktop-showcase" id="centralDesktopPanel" role="tabpanel">
          {/* Showcase Header Bar */}
          <div className="showcase-header-bar" id="showcaseHeader">
            <div className="showcase-info-col">
              <div className="showcase-index-tag">
                <span className="active-index-pill" id="activeProjectIndex">
                  {activeProject.num}
                </span>
                <span className="active-category-pill" id="activeProjectCategory">
                  {activeProject.category}
                </span>
              </div>
              <h3 className="showcase-title" id="activeProjectTitle">
                {activeProject.name}
              </h3>
              <p className="showcase-description" id="activeProjectDesc">
                {activeProject.description}
              </p>
            </div>

            <div className="showcase-links-col">
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="showcase-action-btn btn-visit"
                id="activeLiveLink"
                aria-label={`Visit live website for ${activeProject.name}`}
              >
                <span>VISIT LIVE WEBSITE</span>
                <span className="btn-arrow">&nearr;</span>
              </a>
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="showcase-action-btn btn-github"
                id="activeGithubLink"
                aria-label={`View GitHub repository for ${activeProject.name}`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>GITHUB REPO</span>
                <span className="btn-arrow">&nearr;</span>
              </a>
            </div>
          </div>

          {/* Realistic Desktop Browser Preview Frame */}
          <div className={`desktop-browser-frame ${isSwitching ? 'is-switching' : ''}`}>
            <div className="browser-chrome-bar">
              <div className="browser-traffic-lights" aria-hidden="true">
                <span className="traffic-dot dot-red" />
                <span className="traffic-dot dot-yellow" />
                <span className="traffic-dot dot-green" />
              </div>
              <div className="browser-address-bar">
                <svg className="lock-icon" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span className="browser-url-text" id="browserUrlText">
                  {activeProject.displayUrl}
                </span>
              </div>
              <div className="browser-viewport-tag">
                <span>DESKTOP VIEW &bull; 1440px</span>
              </div>
            </div>

            {/* Interactive / Clickable Browser Viewport Container */}
            <a
              href={activeProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="browser-viewport-screen"
              id="desktopScreenLink"
              aria-label={`Open ${activeProject.name} desktop website in new tab`}
            >
              <img
                src={activeProject.desktopImg}
                alt={`${activeProject.name} desktop website layout`}
                className="desktop-preview-img"
                id="activeDesktopImg"
                style={{
                  opacity: isSwitching ? 0.25 : 1,
                  transform: isSwitching ? 'scale(0.985)' : 'scale(1)',
                  transition: 'opacity 0.18s ease, transform 0.18s ease'
                }}
              />
              <div className="viewport-hover-overlay">
                <span className="hover-view-pill">
                  <span>EXPLORE LIVE SITE</span>
                  <span>&nearr;</span>
                </span>
              </div>
            </a>
          </div>

          {/* Showcase Bottom Meta / Tech Stack Bar */}
          <div className="showcase-bottom-bar">
            <div className="tech-tags-list" id="activeProjectTags">
              {activeProject.tags.map((tag, idx) => (
                <span key={idx} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>
            <div className="showcase-hint">
              <span>SELECT ANY MOBILE PREVIEW TO SWITCH WEBSITES</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Projects Navigation Controls */}
      <div className="projects-mobile-nav-bar" aria-label="Mobile project navigation">
        <button className="mobile-nav-btn btn-prev" id="projectPrevBtn" onClick={handlePrev} aria-label="Previous project">
          <span>&larr;</span>
          <span>PREV</span>
        </button>
        <button className="mobile-nav-btn btn-next" id="projectNextBtn" onClick={handleNext} aria-label="Next project">
          <span>NEXT</span>
          <span>&rarr;</span>
        </button>
      </div>

      <button
        onClick={() => navigateWithCurtain('/web-development')}
        className="projects-marquee-cta"
        style={{ width: '100%', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}
        aria-label="Explore all web development builds"
      >
        <div className="projects-marquee-track">
          <span>EXPLORE ALL 4 WEB DEVELOPMENT BUILDS &bull; FULL SCREEN CAPTURES &bull; CASE STUDIES &rarr;</span>
          <span className="marquee-sep">/</span>
          <span>EXPLORE ALL 4 WEB DEVELOPMENT BUILDS &bull; FULL SCREEN CAPTURES &bull; CASE STUDIES &rarr;</span>
          <span className="marquee-sep">/</span>
        </div>
      </button>
    </section>
  );
};

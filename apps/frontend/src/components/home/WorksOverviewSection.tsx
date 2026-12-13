import React from 'react';
import { usePageTransition } from '../../context/PageTransitionContext';

export const WorksOverviewSection: React.FC = () => {
  const { navigateWithCurtain } = usePageTransition();

  return (
    <section className="services-section" id="services" aria-label="Works">
      {/* WORKS HEADER BAR */}
      <div className="services-header-bar">
        <div className="services-header-index-col" aria-hidden="true" />
        <div className="services-header-title-box">
          <span className="section-eyebrow">THE</span>
          <h2 className="services-main-title">works.</h2>
        </div>
      </div>

      {/* SERVICES ROWS */}
      <div className="services-table">
        {/* Category 1: Web Development */}
        <article
          className="service-row service-row-interactive"
          tabIndex={0}
          role="link"
          onClick={() => navigateWithCurtain('/web-development')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              navigateWithCurtain('/web-development');
            }
          }}
          aria-label="Explore web development showcase and 4 built websites"
          style={{ cursor: 'pointer' }}
        >
          <div className="service-index-cell">
            <span className="service-num">01</span>
          </div>
          <div className="service-title-cell">
            <h3 className="service-name">
              <span className="service-name-link">
                <span>web development</span>
                <span className="service-arrow-indicator">&rarr;</span>
              </span>
            </h3>
          </div>
          <div className="service-list-cell">
            <ul className="subservices-list">
              <li>FRONT END</li>
              <li>CMS INTEGRATION</li>
              <li>CUSTOM SITES</li>
              <li>WEB SCOPING</li>
              <li>ECOMMERCE</li>
              <li>WEB MAINTENANCE</li>
            </ul>
          </div>
          <div className="service-visual-cell">
            <div className="service-visual-link" aria-label="Open web development showcase">
              <img
                src="/assets/service_webdev.jpg"
                alt="Web development laptop interface showcase"
                className="service-img"
                loading="lazy"
              />
              <div className="service-hover-overlay">
                <span className="service-hover-badge">EXPLORE BUILDS &rarr;</span>
              </div>
            </div>
          </div>
        </article>

        {/* Category 2: Writings */}
        <article
          className="service-row service-row-interactive"
          tabIndex={0}
          role="link"
          onClick={() => navigateWithCurtain('/writings')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              navigateWithCurtain('/writings');
            }
          }}
          aria-label="Explore writings and essays archive"
          style={{ cursor: 'pointer' }}
        >
          <div className="service-index-cell">
            <span className="service-num">02</span>
          </div>
          <div className="service-title-cell">
            <h3 className="service-name">
              <span className="service-name-link">
                <span>writings</span>
                <span className="service-arrow-indicator">&rarr;</span>
              </span>
            </h3>
          </div>
          <div className="service-list-cell">
            <ul className="subservices-list">
              <li>ALL WRITINGS</li>
              <li>RESEARCH PAPER</li>
              <li>FEATURE</li>
              <li>ESSAY</li>
              <li>SHORT STORY</li>
              <li>POEM</li>
            </ul>
          </div>
          <div className="service-visual-cell">
            <div className="service-visual-link" aria-label="Open writings archive">
              <img
                src="/assets/service_seo.jpg"
                alt="Writings, research publications, and editorial showcase"
                className="service-img"
                loading="lazy"
              />
              <div className="service-hover-overlay">
                <span className="service-hover-badge">READ ESSAYS &rarr;</span>
              </div>
            </div>
          </div>
        </article>

        {/* Service 3: Dropshipping */}
        <article className="service-row">
          <div className="service-index-cell">
            <span className="service-num">03</span>
          </div>
          <div className="service-title-cell">
            <h3 className="service-name">dropshipping</h3>
          </div>
          <div className="service-list-cell">
            <ul className="subservices-list">
              <li>STORE SETUP</li>
              <li>SUPPLIER SOURCING</li>
              <li>PRODUCT RESEARCH</li>
              <li>AUTOMATION WORKFLOW</li>
              <li>CONVERSION OPTIMIZATION</li>
              <li>AD CREATIVE STRATEGY</li>
            </ul>
          </div>
          <div className="service-visual-cell">
            <img
              src="/assets/service_dropshipping.jpg"
              alt="Dropshipping e-commerce dashboard and store interface showcase"
              className="service-img"
              loading="lazy"
            />
          </div>
        </article>
      </div>
    </section>
  );
};

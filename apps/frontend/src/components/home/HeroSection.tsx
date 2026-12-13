import React from 'react';

export const HeroSection: React.FC = () => {
  return (
    <section className="landing-section" id="hero" aria-label="Introduction">
      {/* TOP HERO ROW: Title + Bench Portrait */}
      <div className="hero-top-row">
        <div className="hero-title-cell">
          <span className="section-eyebrow">THE</span>
          <h1 className="hero-main-title">entrepreneur.</h1>
          <ul className="hero-roles-list" aria-label="Professional roles">
            <li>Web Developer</li>
            <li>UX Designer</li>
            <li>Creative Technologist</li>
          </ul>
        </div>

        <div className="hero-image-cell">
          <div className="image-frame">
            <img
              src="/assets/miguel_bench.jpg"
              alt="Jasim sitting on a wooden bench outdoors with headphones around his neck"
              className="hero-bench-img"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

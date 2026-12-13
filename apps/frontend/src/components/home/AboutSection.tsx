import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <div className="hero-bottom-row" id="about">
      <div className="about-left-col">
        <div className="about-header-text">
          <span className="sub-greeting">HI, I'M JASIM!</span>
          <h2 className="sub-title">This is me.</h2>
        </div>
        <div className="about-portrait-wrapper">
          <img
            src="/assets/miguel_camera.png"
            alt="Jasim holding a vintage camera looking down"
            className="about-camera-img"
            loading="lazy"
          />
        </div>
      </div>

      <div className="about-right-col">
        <div className="about-right-content">
          <h3 className="editorial-headline">
            <span className="headline-line-1">
              <span className="highlight-crimson">Your friendly</span>{' '}
              <span className="highlight-brown">neighbourhood</span>
            </span>
            <span className="headline-line-2 highlight-ghost">developer.</span>
          </h3>

          <div className="editorial-bio-body">
            <p>
              I'm a 21-year-old web developer based in Kerala, India. My path started in 100K Codding Challenge,
              eventually graduating in Bachelor of Sociology from Pondicherry University and DUDC in Arabic
              Language and Literature and now Post graduating in Education from Darul Huda University with
              Bachelor of Business Administration from Uop but somewhere between working in academics and
              wondering how the whole internet is working, I fell down the development rabbit hole and never
              climbed back out.
            </p>
            <p>
              These days I spend most of my time building things in the browser with a designer's eye for detail
              and a developer's stubbornness about getting the spacing right. When I'm not writing code, I'm
              writing and researching topic out of my hands, which keeps the creative side of my brain from
              getting rusty.
            </p>
          </div>

          <div className="editorial-meta-footer">
            <div className="meta-status">
              <span className="status-indicator-dot" />
              <span>AVAILABLE FOR SELECTIVE PROJECTS &bull; 2026/2027</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

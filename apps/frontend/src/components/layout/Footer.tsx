import React from 'react';
import { useLocation } from 'react-router-dom';
import { usePageTransition } from '../../context/PageTransitionContext';

export const Footer: React.FC = () => {
  const location = useLocation();
  const { navigateWithCurtain } = usePageTransition();

  const handleNavClick = (hash: string) => {
    if (location.pathname !== '/') {
      navigateWithCurtain(`/${hash}`);
    } else {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="site-footer" id="footer" aria-label="Footer">
      {/* Top Row: ABOUT | WORKS | CONTACT */}
      <nav className="footer-top-nav-row" aria-label="Footer Navigation">
        <button
          onClick={() => handleNavClick('#hero')}
          className="footer-nav-link"
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          ABOUT
        </button>
        <button
          onClick={() => handleNavClick('#works')}
          className="footer-nav-link"
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          WORKS
        </button>
        <button
          onClick={() => handleNavClick('#chat')}
          className="footer-nav-link"
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          CONTACT
        </button>
      </nav>

      {/* Middle Row: ELSEWHERE & COLOPHON */}
      <div className="footer-middle-row">
        <div className="footer-elsewhere-col">
          <span className="footer-eyebrow">ELSEWHERE</span>
          <ul className="footer-social-list">
            <li>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                INSTAGRAM <span className="footer-arrow">&rarr;</span>
              </a>
            </li>
            <li>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                YOUTUBE <span className="footer-arrow">&rarr;</span>
              </a>
            </li>
            <li>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                LINKEDIN <span className="footer-arrow">&rarr;</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-colophon-col">
          <span className="footer-eyebrow">COLOPHON</span>
          <p className="footer-copyright-text">&copy; 2026 LEGO. ALL RIGHTS RESERVED.</p>
        </div>
      </div>

      {/* Bottom Row: Massive "lego." Display */}
      <div className="footer-bottom-brand-row">
        <h2 className="footer-massive-logo">lego.</h2>
      </div>
    </footer>
  );
};

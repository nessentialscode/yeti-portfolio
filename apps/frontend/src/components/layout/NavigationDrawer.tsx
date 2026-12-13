import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePageTransition } from '../../context/PageTransitionContext';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { navigateWithCurtain } = usePageTransition();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  const handleLinkClick = (target: string, isHash: boolean) => {
    onClose();
    if (isHash) {
      if (location.pathname !== '/') {
        navigateWithCurtain(`/${target}`);
      } else {
        const el = document.querySelector(target);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else {
      if (location.pathname !== target) {
        navigateWithCurtain(target);
      }
    }
  };

  return (
    <div className={`navigation-drawer ${isOpen ? 'is-open' : ''}`} id="navDrawer" aria-hidden={!isOpen}>
      <div className="drawer-backdrop" id="drawerBackdrop" onClick={onClose} />
      <div className="drawer-panel">
        <div className="drawer-header">
          <span className="drawer-brand">lego.</span>
          <button className="drawer-close-btn" id="drawerClose" onClick={onClose} aria-label="Close menu">
            &times;
          </button>
        </div>
        <nav className="drawer-nav">
          <ul className="drawer-links">
            <li>
              <button
                onClick={() => handleLinkClick('#hero', true)}
                className="drawer-nav-item"
                style={{ background: 'none', border: 'none', textAlign: 'left', width: '100%', cursor: 'pointer' }}
              >
                <span>01</span> The Entrepreneur
              </button>
            </li>
            <li>
              <button
                onClick={() => handleLinkClick('#works', true)}
                className="drawer-nav-item"
                style={{ background: 'none', border: 'none', textAlign: 'left', width: '100%', cursor: 'pointer' }}
              >
                <span>02</span> Selected Projects
              </button>
            </li>
            <li>
              <button
                onClick={() => handleLinkClick('/web-development', false)}
                className="drawer-nav-item"
                style={{ background: 'none', border: 'none', textAlign: 'left', width: '100%', cursor: 'pointer' }}
              >
                <span>03</span> Web Development Works
              </button>
            </li>
            <li>
              <button
                onClick={() => handleLinkClick('#services', true)}
                className="drawer-nav-item"
                style={{ background: 'none', border: 'none', textAlign: 'left', width: '100%', cursor: 'pointer' }}
              >
                <span>04</span> The Works
              </button>
            </li>
            <li>
              <button
                onClick={() => handleLinkClick('/writings', false)}
                className="drawer-nav-item"
                style={{ background: 'none', border: 'none', textAlign: 'left', width: '100%', cursor: 'pointer' }}
              >
                <span>05</span> Writings Archive
              </button>
            </li>
            <li>
              <button
                onClick={() => handleLinkClick('#chat', true)}
                className="drawer-nav-item"
                style={{ background: 'none', border: 'none', textAlign: 'left', width: '100%', cursor: 'pointer' }}
              >
                <span>06</span> Let's Chat
              </button>
            </li>
          </ul>
        </nav>
        <div className="drawer-footer">
          <p>Kerala, India &bull; &copy; 2026 Jasim</p>
        </div>
      </div>
    </div>
  );
};

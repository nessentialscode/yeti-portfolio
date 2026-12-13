import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface PageTransitionContextType {
  navigateWithCurtain: (to: string) => void;
  isTransitioning: boolean;
}

const PageTransitionContext = createContext<PageTransitionContextType | undefined>(undefined);

export const PageTransitionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [curtainState, setCurtainState] = useState<'idle' | 'covering' | 'revealing'>('idle');

  // Trigger reveal animation on initial load or route change if covered
  useEffect(() => {
    if (curtainState === 'covering') {
      window.scrollTo(0, 0);
      const timer = setTimeout(() => {
        setCurtainState('revealing');
        const endTimer = setTimeout(() => {
          setCurtainState('idle');
        }, 950);
        return () => clearTimeout(endTimer);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  const navigateWithCurtain = useCallback((targetUrl: string) => {
    if (!targetUrl || targetUrl === '#' || targetUrl.startsWith('#')) return;

    if (targetUrl.startsWith('http')) {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    setCurtainState('covering');

    setTimeout(() => {
      navigate(targetUrl);
    }, 720);
  }, [navigate]);

  return (
    <PageTransitionContext.Provider
      value={{
        navigateWithCurtain,
        isTransitioning: curtainState !== 'idle'
      }}
    >
      {/* 12-Column Editorial Transition Curtain */}
      <div
        id="pageTransitionCurtain"
        className={`page-transition-curtain ${
          curtainState === 'covering'
            ? 'is-covering'
            : curtainState === 'revealing'
            ? 'is-revealing'
            : ''
        }`}
        aria-hidden="true"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="curtain-column"
            style={{ ['--col-idx' as any]: i }}
          />
        ))}
      </div>

      {children}
    </PageTransitionContext.Provider>
  );
};

export const usePageTransition = () => {
  const context = useContext(PageTransitionContext);
  if (!context) {
    throw new Error('usePageTransition must be used within a PageTransitionProvider');
  }
  return context;
};

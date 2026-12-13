import React, { useEffect, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { usePageTransition } from '../../context/PageTransitionContext';

interface HeaderProps {
  onOpenMenu: () => void;
}

interface ClockItem {
  city?: string;
  tz: string;
  zone: string;
}

const CLOCK_DATA: ClockItem[] = [
  { tz: 'Europe/Berlin', zone: 'CEST' },
  { city: 'LONDON', tz: 'Europe/London', zone: 'BST' },
  { city: 'NEW YORK', tz: 'America/New_York', zone: 'EDT' },
  { city: 'LOS ANGELES', tz: 'America/Los_Angeles', zone: 'PDT' },
  { city: 'BRISBANE', tz: 'Australia/Brisbane', zone: 'AEST' }
];

export const Header: React.FC<HeaderProps> = ({ onOpenMenu }) => {
  const { theme, toggleTheme } = useTheme();
  const { navigateWithCurtain } = usePageTransition();
  const [times, setTimes] = useState<Record<string, string>>({});

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      const newTimes: Record<string, string> = {};

      CLOCK_DATA.forEach(clock => {
        try {
          const formatter = new Intl.DateTimeFormat('en-GB', {
            timeZone: clock.tz,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
          });
          newTimes[clock.tz] = formatter.format(now);
        } catch {
          newTimes[clock.tz] = now.toLocaleTimeString();
        }
      });

      setTimes(newTimes);
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="site-header" id="header">
      <div className="header-logo-col">
        <button
          onClick={() => navigateWithCurtain('/')}
          className="brand-logo"
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          aria-label="lego. homepage"
        >
          lego.
        </button>
      </div>

      <div className="header-ticker-col" aria-live="off">
        <div className="world-clocks-wrapper">
          <div className="world-clocks-ticker" id="clocksTicker">
            {CLOCK_DATA.map((clock, idx) => (
              <React.Fragment key={clock.tz}>
                <span className="clock-item" data-tz={clock.tz}>
                  {clock.city && <span className="clock-city">{clock.city} </span>}
                  <span className="clock-time">{times[clock.tz] || '--:--:--'}</span>{' '}
                  <span className="clock-zone">{clock.zone}</span>
                </span>
                {idx < CLOCK_DATA.length - 1 && <span className="ticker-slash">/</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="ticker-accent-pill" aria-hidden="true" />
      </div>

      <div className="header-actions-col">
        <button
          className="theme-toggle-btn"
          id="themeToggle"
          onClick={toggleTheme}
          aria-label="Toggle visual theme"
        >
          <span className="theme-label" id="themeLabel">
            {theme === 'dark' ? 'DARK' : 'LIGHT'}
          </span>
          <span className="theme-checkbox-box" />
        </button>
        <button
          className="menu-toggle-btn"
          id="menuToggle"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
          aria-expanded="false"
        >
          <span className="menu-line" />
          <span className="menu-line" />
          <span className="menu-line" />
        </button>
      </div>
    </header>
  );
};

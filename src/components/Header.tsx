import { useEffect, useRef, useState } from 'react';
import type { DataSourceStatus } from '../types/fuel';
import { formatDisplayDate } from '../utils/fuelAnalytics';

interface HeaderProps {
  status: DataSourceStatus;
  latestDate: string | null;
  lastFetchedAt: string | null;
  themeMode: 'light' | 'dark';
  onToggleTheme: () => void;
  onRefresh: () => void;
}

const NAV_ITEMS = [
  { href: '#overview', label: 'Overview' },
  { href: '#history', label: 'History' },
  { href: '#intelligence', label: 'Intelligence' },
  { href: '#calculator', label: 'Calculator' },
  { href: '#mechanism', label: 'Mechanism' },
  { href: '#about-data', label: 'Data' },
];

export function Header({
  status,
  latestDate,
  lastFetchedAt,
  themeMode,
  onToggleTheme,
  onRefresh,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const statusText =
    status === 'live'
      ? 'Live OpenDOSM feed'
      : status === 'cached'
        ? 'Cached OpenDOSM snapshot'
        : status === 'loading'
          ? 'Fetching OpenDOSM feed'
          : 'OpenDOSM feed unavailable';

  const fetchedLabel = lastFetchedAt
    ? new Date(lastFetchedAt).toLocaleTimeString('en-MY', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div className="status-bar" role="region" aria-label="Data feed status">
        <div className="container status-bar__inner">
          <div className="status-bar__meta">
            <span className="status-bar__tag" role="status" aria-live="polite">
              <span
                className={`status-bar__indicator ${
                  status === 'cached'
                    ? 'status-bar__indicator--cached'
                    : status === 'error'
                      ? 'status-bar__indicator--error'
                      : ''
                }`}
                aria-hidden="true"
              />
              {statusText}
            </span>
            {latestDate && (
              <span>Latest official week: {formatDisplayDate(latestDate)}</span>
            )}
            {fetchedLabel && <span>Synced at {fetchedLabel}</span>}
          </div>

          <div className="status-bar__actions">
            <button
              type="button"
              className="status-bar__refresh"
              onClick={onRefresh}
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Refreshing…' : 'Refresh data'}
            </button>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <a
            href="#overview"
            className="brand-mark"
            aria-label="Ringgit and Liter, Malaysia Fuel Price Intelligence home"
          >
            <span className="brand-mark__name">Ringgit &amp; Liter</span>
            <span className="brand-mark__sub">Malaysia fuel intelligence</span>
          </a>

          <nav className="site-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="site-nav__link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-controls">
            <button
              type="button"
              className="mode-toggle"
              onClick={onToggleTheme}
              aria-pressed={themeMode === 'dark'}
              aria-label={
                themeMode === 'dark'
                  ? 'Switch to warm ivory editorial mode'
                  : 'Switch to deep hedge dark mode'
              }
            >
              {themeMode === 'dark' ? 'Ivory paper' : 'Deep hedge'}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation-drawer"
            className="mobile-drawer"
            aria-label="Mobile navigation"
          >
            <div className="container">
              <ul className="mobile-drawer__list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="mobile-drawer__link"
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

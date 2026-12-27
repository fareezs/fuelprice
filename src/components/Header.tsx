import { useEffect, useRef, useState } from 'react';

export type AppRoute = '/' | '/history' | '/insights' | '/calculator' | '/about';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_ITEMS: Array<{ route: AppRoute; label: string }> = [
  { route: '/', label: 'Overview' },
  { route: '/insights', label: 'Insights' },
  { route: '/about', label: 'About' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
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

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(route);
  };

  const isHome = currentRoute === '/';

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className={`site-header ${isHome ? 'site-header--emerald' : ''}`}>
        <div className="container site-header__inner">
          <a
            href="/"
            className="brand-mark"
            aria-label="Fuel Intelligence home"
            onClick={(e) => handleLinkClick(e, '/')}
          >
            <svg
              className="brand-mark__icon"
              width="26"
              height="26"
              viewBox="0 0 64 64"
              aria-hidden="true"
            >
              <rect
                width="64"
                height="64"
                rx="14"
                fill={isHome ? 'var(--color-totem)' : 'var(--color-emerald)'}
              />
              <path
                d="M32 14 C32 14 46 31 46 40 C46 47.7 39.7 54 32 54 C24.3 54 18 47.7 18 40 C18 31 32 14 32 14 Z"
                fill="var(--color-accent)"
              />
            </svg>
            <span className="brand-mark__name">Fuel Intelligence</span>
          </a>

          <nav className="site-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.route}
                href={item.route}
                className="site-nav__link"
                aria-current={currentRoute === item.route ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.route)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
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
                <li>
                  <a
                    href="/"
                    className="mobile-drawer__link"
                    onClick={(e) => handleLinkClick(e, '/')}
                  >
                    Overview
                  </a>
                </li>
                <li>
                  <a
                    href="/history"
                    className="mobile-drawer__link"
                    onClick={(e) => handleLinkClick(e, '/history')}
                  >
                    Prices &amp; History
                  </a>
                </li>
                <li>
                  <a
                    href="/insights"
                    className="mobile-drawer__link"
                    onClick={(e) => handleLinkClick(e, '/insights')}
                  >
                    Insights
                  </a>
                </li>
                <li>
                  <a
                    href="/calculator"
                    className="mobile-drawer__link"
                    onClick={(e) => handleLinkClick(e, '/calculator')}
                  >
                    Calculator
                  </a>
                </li>
                <li>
                  <a
                    href="/about"
                    className="mobile-drawer__link"
                    onClick={(e) => handleLinkClick(e, '/about')}
                  >
                    About
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

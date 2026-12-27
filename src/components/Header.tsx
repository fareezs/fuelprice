import { useEffect, useRef, useState } from 'react';

const NAV_ITEMS = [
  { href: '#overview', label: 'Overview' },
  { href: '#insights', label: 'Insights' },
  { href: '#about', label: 'About' },
];

export function Header() {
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

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container site-header__inner">
          <a href="#overview" className="brand-mark" aria-label="Fuel Intelligence home">
            <span className="brand-mark__glyph" aria-hidden="true">
              F
            </span>
            <span className="brand-mark__name">Fuel Intelligence</span>
          </a>

          <nav className="site-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="site-nav__link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a href="#calculator" className="nav-cta">
              Calculate spend
            </a>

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
                <li>
                  <a
                    href="#calculator"
                    className="mobile-drawer__link"
                    onClick={() => setMenuOpen(false)}
                  >
                    Calculate spend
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

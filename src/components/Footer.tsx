import type { AppRoute } from './Header';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__row">
          <span className="site-footer__brand">Fuel Intelligence</span>
          <nav className="site-footer__links" aria-label="Footer navigation">
            <a href="/" onClick={(e) => handleNav(e, '/')}>
              Overview
            </a>
            <a href="/history" onClick={(e) => handleNav(e, '/history')}>
              History
            </a>
            <a href="/insights" onClick={(e) => handleNav(e, '/insights')}>
              Insights
            </a>
            <a href="/calculator" onClick={(e) => handleNav(e, '/calculator')}>
              Calculator
            </a>
            <a href="/about" onClick={(e) => handleNav(e, '/about')}>
              About
            </a>
          </nav>
        </div>

        <p className="site-footer__credits">
          Live weekly data from Malaysia’s Ministry of Finance via OpenDOSM (
          <a
            href="https://data.gov.my/data-catalogue/fuelprice"
            target="_blank"
            rel="noopener noreferrer"
          >
            data.gov.my
          </a>
          ). Photography via Wikimedia Commons: Kuala Lumpur night skyline by Azreey (CC BY-SA 4.0)
          and offshore tanker by ImagePerson (CC BY 4.0).
        </p>
      </div>
    </footer>
  );
}

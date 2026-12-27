export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__mast">Ringgit &amp; Liter</div>
        <div className="site-footer__bottom">
          <nav className="site-footer__links" aria-label="Footer navigation">
            <a href="#overview">Overview</a>
            <a href="#history">Historical explorer</a>
            <a href="#intelligence">Market intelligence</a>
            <a href="#calculator">Fuel cost calculator</a>
            <a href="#mechanism">Pricing mechanism</a>
            <a href="#about-data">Data provenance</a>
          </nav>

          <p className="site-footer__attribution">
            Fuel price series sourced directly from Malaysia’s Ministry of Finance via the official
            OpenDOSM Data Catalogue API (data.gov.my). Editorial briefings cite verified primary
            releases from the World Bank, International Energy Agency, and Ministry of Finance
            Malaysia.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__mast">Fuel Intelligence</div>
        <div className="site-footer__row">
          <nav className="site-footer__links" aria-label="Footer navigation">
            <a href="#overview">Overview</a>
            <a href="#history">History</a>
            <a href="#insights">Insights</a>
            <a href="#calculator">Calculator</a>
            <a href="#about">About</a>
          </nav>

          <div className="site-footer__credits">
            <p>
              Weekly fuel series sourced live from the Ministry of Finance Malaysia via OpenDOSM (
              <a
                href="https://data.gov.my/data-catalogue/fuelprice"
                target="_blank"
                rel="noopener noreferrer"
              >
                data.gov.my
              </a>
              ). Market briefings link directly to verified World Bank, IEA, and MOF publications.
            </p>
            <p>
              Photography via Wikimedia Commons: refinery at blue hour by W.carter (CC BY-SA 4.0)
              and offshore oil tanker by ImagePerson (CC BY 4.0).
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

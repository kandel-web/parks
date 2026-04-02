/* =====================================================
   Providence Parks — Shared Nav/Footer Injector
   Injects consistent nav & footer into sub-pages
   ===================================================== */

(function() {
  // Determine depth from root — check if we're inside a known subdirectory
  const depth = /\/(divisions|attractions|parks)\//.test(window.location.pathname) ? '../' : '';

  // ---- NAV ----
  const navPlaceholder = document.getElementById('nav-placeholder');
  if (navPlaceholder) {
    navPlaceholder.innerHTML = `
    <a href="${depth}index.html#main-content" class="skip-link">Skip to main content</a>
    <nav class="site-nav" role="navigation" aria-label="Main navigation">
      <div class="nav-inner">
        <a href="${depth}index.html" class="nav-logo" aria-label="Providence Parks — Home">
          <img src="${depth}providence-parks-logo-correctgreen.png" alt="Providence Parks logo" />
          <div class="nav-logo-text">
            <span class="dept-name">Providence Parks</span>
            <span class="city-name">City of Providence, RI</span>
          </div>
        </a>
        <div class="nav-links" role="list">
          <div class="nav-dropdown" role="listitem">
            <button aria-haspopup="true" aria-expanded="false">Divisions</button>
            <ul class="dropdown-menu" role="menu">
              <li><a href="${depth}divisions/forestry.html" role="menuitem">🌳 Forestry</a></li>
              <li><a href="${depth}divisions/neighborhood-park-services.html" role="menuitem">🏞️ Neighborhood Park Services</a></li>
              <li><a href="${depth}divisions/facilities-maintenance.html" role="menuitem">🔧 Facilities &amp; Maintenance</a></li>
              <li><a href="${depth}divisions/design.html" role="menuitem">📐 Design &amp; Project Management</a></li>
            </ul>
          </div>
          <div class="nav-dropdown" role="listitem">
            <button aria-haspopup="true" aria-expanded="false">Attractions</button>
            <ul class="dropdown-menu" role="menu">
              <li><a href="${depth}attractions/museum-of-natural-history.html" role="menuitem">🦕 Museum of Natural History</a></li>
              <li><a href="${depth}attractions/botanical-center.html" role="menuitem">🌸 Botanical Center</a></li>
              <li><a href="${depth}attractions/zoo-gateway.html" role="menuitem">🦁 Roger Williams Park Zoo Gateway</a></li>
              <li><a href="${depth}attractions/casino-betsey-williams.html" role="menuitem">🏛️ Casino &amp; Betsey Williams Cottage</a></li>
              <li><a href="${depth}attractions/providence-rink.html" role="menuitem">⛸️ Providence City Center Rink</a></li>
            </ul>
          </div>
          <a href="${depth}parks/index.html" role="listitem">Parks</a>
          <a href="${depth}parks/north-burial-ground.html" role="listitem">North Burial Ground</a>
          <a href="${depth}about.html" role="listitem">About</a>
        </div>
        <button class="nav-hamburger" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-nav">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
    <div class="mobile-nav-overlay" aria-hidden="true"></div>
    <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
      <button class="mobile-nav-close" aria-label="Close navigation">✕</button>
      <div class="mobile-nav-section">
        <h3>Divisions</h3>
        <a href="${depth}divisions/forestry.html">🌳 Forestry</a>
        <a href="${depth}divisions/neighborhood-park-services.html">🏞️ Neighborhood Park Services</a>
        <a href="${depth}divisions/facilities-maintenance.html">🔧 Facilities &amp; Maintenance</a>
        <a href="${depth}divisions/design.html">📐 Design &amp; Project Management</a>
      </div>
      <div class="mobile-nav-section">
        <h3>Attractions</h3>
        <a href="${depth}attractions/museum-of-natural-history.html">🦕 Museum of Natural History</a>
        <a href="${depth}attractions/botanical-center.html">🌸 Botanical Center</a>
        <a href="${depth}attractions/zoo-gateway.html">🦁 Zoo Gateway</a>
        <a href="${depth}attractions/casino-betsey-williams.html">🏛️ Casino &amp; Betsey Williams Cottage</a>
        <a href="${depth}attractions/providence-rink.html">⛸️ Providence City Center Rink</a>
      </div>
      <div class="mobile-nav-section">
        <h3>Parks</h3>
        <a href="${depth}parks/index.html">🗺️ All Parks &amp; Map</a>
        <a href="${depth}parks/north-burial-ground.html">⚰️ North Burial Ground</a>
      </div>
      <div class="mobile-nav-section">
        <h3>Department</h3>
        <a href="${depth}about.html">ℹ️ About &amp; Strategic Plan</a>
      </div>
    </nav>`;
  }

  // ---- FOOTER ----
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = `
    <footer class="site-footer" role="contentinfo">
      <div class="footer-inner">
        <div class="footer-grid">
          <div class="footer-brand">
            <img src="${depth}prov-parks-logo-vert.png" alt="Providence Parks Department" class="footer-logo" loading="lazy" />
            <p>Providence Parks creates and maintains exceptional, accessible green spaces that serve as the foundation for wellbeing, quality of life, and environmental stewardship in Providence, Rhode Island.</p>
            <div class="footer-social" aria-label="Social media links">
              <a href="#" class="social-btn" aria-label="Facebook">f</a>
              <a href="#" class="social-btn" aria-label="Instagram">ig</a>
              <a href="#" class="social-btn" aria-label="Twitter/X">𝕏</a>
            </div>
          </div>
          <nav class="footer-col" aria-label="Divisions navigation">
            <h4>Divisions</h4>
            <ul>
              <li><a href="${depth}divisions/forestry.html">Forestry</a></li>
              <li><a href="${depth}divisions/neighborhood-park-services.html">Neighborhood Park Services</a></li>
              <li><a href="${depth}divisions/facilities-maintenance.html">Facilities &amp; Maintenance</a></li>
              <li><a href="${depth}divisions/design.html">Design &amp; Project Mgmt</a></li>
            </ul>
          </nav>
          <nav class="footer-col" aria-label="Attractions navigation">
            <h4>Attractions</h4>
            <ul>
              <li><a href="${depth}attractions/museum-of-natural-history.html">Museum of Natural History</a></li>
              <li><a href="${depth}attractions/botanical-center.html">Botanical Center</a></li>
              <li><a href="${depth}attractions/zoo-gateway.html">Zoo Gateway Center</a></li>
              <li><a href="${depth}attractions/casino-betsey-williams.html">Casino &amp; Betsey Williams Cottage</a></li>
              <li><a href="${depth}attractions/providence-rink.html">Providence City Center Rink</a></li>
            </ul>
          </nav>
          <nav class="footer-col" aria-label="Other destinations">
            <h4>Also Visit</h4>
            <ul>
              <li><a href="${depth}parks/north-burial-ground.html">North Burial Ground</a></li>
              <li><a href="${depth}parks/index.html">All Parks &amp; Map</a></li>
              <li><a href="${depth}parks/triggs-memorial-golf.html">Triggs Golf Course</a></li>
              <li><a href="${depth}parks/providence-rink.html">Providence Rink (Park Page)</a></li>
            </ul>
          </nav>
          <div class="footer-col">
            <h4>Contact</h4>
            <address>
              Providence Parks Department<br />
              City Hall, 25 Dorrance Street<br />
              Providence, RI 02903<br /><br />
              Superintendent: Wendy Nilsson<br />
              <a href="${depth}index.html">providenceri.gov/parks</a>
            </address>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2025 City of Providence, RI. All rights reserved. Providence Parks Department.</p>
          <span class="ada-badge" role="note" aria-label="Accessibility statement">♿ WCAG 2.1 AA Accessible</span>
        </div>
      </div>
    </footer>`;
  }
})();

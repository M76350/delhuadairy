/**
 * Delhua DAIRY — components.js
 * Navbar + Footer ko dynamically inject karta hai sabhi pages mein.
 * Isse har page pe same navbar/footer guaranteed rahega.
 */
(function () {
  'use strict';

  /* ─── Active page detect ──────────────────────────────── */
  const page = location.pathname.split('/').pop() || 'index.html';
  const currentPath = location.pathname.replace(/\\/g, '/');

  const navLinks = [
    { href: 'index.html',    label: 'Home',              icon: 'fa-home' },
    { href: 'about.html',    label: 'Hamare Baare Mein', icon: 'fa-leaf' },
    { href: 'products.html', label: 'Utpaad',            icon: 'fa-shopping-basket' },
    { href: 'gallery.html',  label: 'Gallery',           icon: 'fa-images' },
    { href: 'blog/index.html', label: 'Dairy Blog',        icon: 'fa-newspaper' },
    { href: 'contact.html',  label: 'Sampark',           icon: 'fa-envelope' },
  ];

  const seoLinks = [
    { href: 'pages/dairy-services.html', label: 'Dairy Services' },
    { href: 'pages/milk-collection-process.html', label: 'Milk Collection Process' },
    { href: 'pages/sudha-dairy-association.html', label: 'Sudha Dairy Association' },
    { href: 'pages/kochas-chilling-plant.html', label: 'Kochas Chilling Plant' },
    { href: 'pages/farmer-information.html', label: 'Farmer Information' },
    { href: 'pages/animal-care.html', label: 'Animal Care & Cattle Feed' },
    { href: 'districts/nearby-districts.html', label: 'Nearby Districts' },
    { href: 'dairy-in-kochas.html', label: 'Dairy in Kochas' },
    { href: 'fresh-milk-in-dinara.html', label: 'Fresh Milk in Dinara' },
    { href: 'milk-delivery-in-rohtas.html', label: 'Milk Delivery in Rohtas' },
    { href: 'milk-collection-centre-in-delhuan.html', label: 'Milk Collection Centre' },
    { href: 'digital-milk-payment-system.html', label: 'Digital Milk Payment' },
  ];

  function isActive(href) {
    return href === page || (page === '' && href === 'index.html') ||
      (href === 'blog/index.html' && currentPath.includes('/blog/'));
  }

  /* ─── Build Navbar HTML ──────────────────────────────── */
  function buildNavbar() {
    const desktopLinks = navLinks.map(l =>
      `<a href="${l.href}" class="nav-link${isActive(l.href) ? ' active' : ''}">${l.label}</a>`
    ).join('');
    const seoMenuLinks = seoLinks.map(l =>
      `<a href="${l.href}" class="nav-dropdown-link">${l.label}</a>`
    ).join('');

    const mobileLinks = navLinks.map(l =>
      `<a href="${l.href}" class="mobile-nav-link${isActive(l.href) ? ' active' : ''}">
        <i class="fas ${l.icon}" aria-hidden="true"></i>${l.label}
       </a>`
    ).join('');
    const mobileSeoLinks = seoLinks.map(l =>
      `<a href="${l.href}" class="mobile-nav-link"><i class="fas fa-map-marker-alt" aria-hidden="true"></i>${l.label}</a>`
    ).join('');

    return `
<div id="announcement-banner" role="banner">
  <span>🎉 Nayi seva — Ab ghar par fresh doodh delivery uplabdh hai! &nbsp;
    <a href="contact.html">Abhi order karein →</a>
  </span>
  <button class="banner-close" aria-label="Banner band karein" type="button">✕</button>
</div>

<nav id="navbar" aria-label="Main Navigation">
  <div class="nav-inner">

    <!-- Logo -->
    <a href="index.html" class="nav-logo" aria-label="Delhua Dairy Home">
      <div class="nav-logo-icon" aria-hidden="true">🐄</div>
      <div>
        <div class="nav-logo-name">Delhua Dairy</div>
        <div class="nav-logo-sub">Pure &amp; Fresh</div>
      </div>
    </a>

    <!-- Desktop Links -->
    <div class="nav-links" role="menubar" aria-label="Main menu">
      ${desktopLinks}
      <div class="nav-dropdown">
        <button class="nav-link nav-dropdown-trigger" type="button" aria-haspopup="true">
          Local Services <i class="fas fa-chevron-down" aria-hidden="true"></i>
        </button>
        <div class="nav-dropdown-menu" role="menu">
          ${seoMenuLinks}
        </div>
      </div>
    </div>

    <!-- Right side -->
    <div class="nav-right">
      <a href="contact.html" class="btn btn-secondary btn-sm nav-cta-btn" aria-label="Sampark Karein">
        <i class="fas fa-phone-alt" aria-hidden="true"></i>
        <span>Sampark Karein</span>
      </a>
      <button id="hamburger" class="hamburger"
              aria-label="Menu toggle" aria-expanded="false" aria-controls="mobile-menu"
              type="button">
        <span></span><span></span><span></span>
      </button>
    </div>

  </div><!-- /.nav-inner -->

  <!-- Mobile Menu -->
  <div id="mobile-menu" role="navigation" aria-label="Mobile Navigation" aria-hidden="true">
    <div class="mobile-menu-inner">
      ${mobileLinks}
      <div class="mobile-seo-links" aria-label="Local dairy services">
        ${mobileSeoLinks}
      </div>
      <a href="contact.html" class="btn btn-primary mobile-order-btn">
        <i class="fas fa-phone-alt" aria-hidden="true"></i> Abhi Order Karein
      </a>
    </div>
  </div>
</nav>

<div id="nav-overlay" aria-hidden="true"></div>`;
  }

  /* ─── Build Footer HTML ──────────────────────────────── */
  function buildFooter() {
    const quickLinks = navLinks.map(l =>
      `<li><a href="${l.href}" class="footer-link">
         <i class="fas fa-chevron-right" aria-hidden="true"></i>${l.label}
       </a></li>`
    ).join('');
    const seoFooterLinks = seoLinks.map(l =>
      `<li><a href="${l.href}" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>${l.label}</a></li>`
    ).join('');

    return `
<footer class="site-footer" role="contentinfo">
  <div class="footer-wave" aria-hidden="true"></div>
  <div class="footer-body">
    <div class="container-custom">
      <div class="footer-grid">

        <!-- Brand -->
        <div class="footer-brand">
          <a href="index.html" class="footer-logo-link" aria-label="Delhua Dairy Home">
            <div class="footer-logo-icon">
              <img src="assets/logo/Delhua-dairy-logo-image.webp" alt="Delhua Dairy logo" />
            </div>
            <div>
              <div class="footer-logo-name">Delhua Dairy</div>
              <div class="footer-logo-sub">Pure &amp; Fresh</div>
            </div>
          </a>
          <p class="footer-tagline">
            Delhuan Dairy is a local dairy and milk collection business in Delhua Village,
            Dinara, Kochas block, Rohtas, Bihar.
          </p>
          <div class="footer-signature-wrap">
            <img src="assets/logo/signature.png" alt="Delhua Dairy seal with Anil Kumar Singh's signature" class="footer-signature" width="1254" height="1254" loading="lazy" decoding="async" />
            <span class="footer-sig-name">Anil Kumar Singh — Sansthapak</span>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="footer-heading">Quick Links</h3>
          <ul class="footer-links-list">${quickLinks}</ul>
          <h3 class="footer-heading" style="margin-top:1.5rem">Hamare Other Links</h3>
          <ul class="footer-links-list">
            <li><a href="https://Delhua-dairy.netlify.app/" target="_blank" rel="noopener" class="footer-link"><i class="fas fa-external-link-alt" aria-hidden="true"></i>Delhua Dairy (Old Site)</a></li>
            <li><a href="https://Delhua-village-tour.vercel.app/" target="_blank" rel="noopener" class="footer-link"><i class="fas fa-external-link-alt" aria-hidden="true"></i>Delhua Village Tour</a></li>
          </ul>
          <h3 class="footer-heading" style="margin-top:1.5rem">Local Dairy Services</h3>
          <ul class="footer-links-list">${seoFooterLinks}</ul>
        </div>

        <!-- Products -->
        <div>
          <h3 class="footer-heading">Hamare Utpaad</h3>
          <ul class="footer-links-list">
            <li><a href="products.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>Fresh Milk — availability by enquiry</a></li>
            <li><a href="products.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>Desi Ghee — availability by enquiry</a></li>
            <li><a href="products.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>Paneer</a></li>
            <li><a href="products.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>Curd</a></li>
            <li><a href="products.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>Butter &amp; Buttermilk</a></li>
            <li><a href="animal-care.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>Cattle Feed &amp; Animal Care</a></li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="footer-heading">Sampark</h3>
          <div class="footer-contact-list">
            <div class="footer-contact-row">
              <div class="footer-contact-icon"><i class="fas fa-map-marker-alt" aria-hidden="true"></i></div>
              <span class="footer-contact-text">Delhua Dairy Farm<br>Delhua Village, Chitaon Panchayat<br>Indour Post Office, Dinara Thana<br>Kochas Prakhand, Rohtas, Bihar — 802213, India</span>
            </div>
            <div class="footer-contact-row">
              <div class="footer-contact-icon"><i class="fas fa-phone" aria-hidden="true"></i></div>
              <a href="tel:+917635065908" class="footer-contact-text footer-tel">+91 76350 65908</a>
            </div>
            <div class="footer-contact-row">
              <div class="footer-contact-icon"><i class="fab fa-whatsapp" aria-hidden="true"></i></div>
              <a href="https://wa.me/917635065908" class="footer-contact-text footer-tel" target="_blank" rel="noopener">WhatsApp: +91 76350 65908</a>
            </div>
            <div class="footer-contact-row">
              <div class="footer-contact-icon"><i class="fas fa-envelope" aria-hidden="true"></i></div>
              <a href="mailto:Delhuadairy@gmail.com" class="footer-contact-text footer-tel">Delhuadairy@gmail.com</a>
            </div>
            <div class="footer-contact-row">
              <div class="footer-contact-icon"><i class="fas fa-clock" aria-hidden="true"></i></div>
              <span class="footer-contact-text">Delivery: Subah 5AM – 7AM</span>
            </div>
          </div>
          <div class="footer-social" role="list" aria-label="Social Media Links">
            <a href="#" class="social-icon" aria-label="Facebook" role="listitem"><i class="fab fa-facebook-f" aria-hidden="true"></i></a>
            <a href="https://www.instagram.com/delhuadairy1?avpt=MTJzaGo3czJpMzRtNQ==" class="social-icon" aria-label="Instagram" target="_blank" rel="noopener noreferrer" role="listitem"><i class="fab fa-instagram" aria-hidden="true"></i></a>
            <a href="https://wa.me/917635065908" class="social-icon" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" role="listitem"><i class="fab fa-whatsapp" aria-hidden="true"></i></a>
            <a href="https://youtube.com/@delhuandairy?si=trj0KnnbUKawLEck" class="social-icon" aria-label="YouTube" target="_blank" rel="noopener noreferrer" role="listitem"><i class="fab fa-youtube" aria-hidden="true"></i></a>
          </div>
        </div>

      </div>
    </div>
  </div>

  <!-- Footer Bottom -->
  <div class="footer-bottom">
    <div class="container-custom">
      <div class="footer-bottom-inner">
        <span>© 2024 Delhua Dairy. Developed by Manish kumar .</span>
        <div class="footer-bottom-links">
          <a href="privacy-policy.html">Privacy Policy</a>
          <a href="terms-and-conditions.html">Terms &amp; Conditions</a>
        </div>
      </div>
    </div>
  </div> 
</footer>

<!-- WhatsApp Float -->
<a href="https://wa.me/917635065908" class="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp par sampark karein">
  <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="white" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a6.508 6.508 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
</a>
<button id="back-to-top" aria-label="Upar wapas jaayein" type="button">
  <i class="fas fa-chevron-up" aria-hidden="true"></i>
</button>`;
  }

  /* ─── Inject into page ───────────────────────────────── */
  function inject() {
    /* Navbar — inject before first child of body */
    const navPlaceholder = document.getElementById('site-navbar');
    if (navPlaceholder) {
      navPlaceholder.outerHTML = buildNavbar();
    }

    /* Footer — inject into #site-footer placeholder */
    const footerPlaceholder = document.getElementById('site-footer');
    if (footerPlaceholder) {
      footerPlaceholder.outerHTML = buildFooter();
    }
  }

  /* Run immediately if DOM ready, else on DOMContentLoaded */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();

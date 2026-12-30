/* ==========================================================================
   CHIRANJIB DAS — PORTFOLIO / UI + INTERACTIONS
   ========================================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const root = document.documentElement;
const body = document.body;
const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)');

const EMAIL = 'chiranjibdas28094@gmail.com';
const SECTION_ACCENTS = {
  home: '#c9ff3d',
  about: '#61e5c6',
  work: '#c9ff3d',
  capabilities: '#8d9bff',
  journey: '#ffb455',
  contact: '#c9ff3d'
};

/* --------------------------------------------------------------------------
   Case study content
   -------------------------------------------------------------------------- */
const PROJECTS = {
  sattriya: {
    index: '01',
    accent: '#c9ff3d',
    kicker: 'Case study / Computer Vision',
    title: 'Recognition of Sattriya Dance Double-Handed Mudras',
    lede: 'Sattriya is a classical Assamese dance form built on precise hand gestures, or mudras. This project trains an object-detection model to read double-handed mudras from images and live video — making a piece of intangible cultural heritage machine-readable.',
    role: 'Computer Vision Developer',
    timeline: 'Aug 2023 — Jun 2024',
    focus: 'Cultural heritage · Real-time detection',
    cover: { src: './assets/work/sattriya-cover.jpg', alt: '3D render of two stylized hands forming a Sattriya dance mudra with lime tracking overlays', tag: 'Custom 3D visual', caption: 'Double-handed mudra · custom 3D concept visual' },
    steps: ['Capture', 'Annotate', 'Train', 'Recognise'],
    sections: [
      { k: 'The challenge', v: 'Double-handed mudras need to be read together, not one hand at a time. The system had to recognise these combined gestures accurately from both still images and live video streams.' },
      { k: 'The approach', v: 'I collected image and video references, labelled and augmented frames in Roboflow, and trained YOLOv5 and YOLOv8 object-detection models in Google Colab. The pipeline was tuned for data annotation, augmentation and deep-learning detection.' },
      { k: 'The result', v: 'A computer-vision system that recognises traditional Sattriya mudras in real time, using OpenCV for image and video inference. The project applies modern AI to preserve and digitise Assamese cultural heritage.' }
    ],
    stack: ['Python', 'YOLOv5 / YOLOv8', 'OpenCV', 'Roboflow', 'Google Colab', 'Data Annotation'],
    note: 'Academic / personal project · Aug 2023 — Jun 2024 · 3D and concept visuals created for this portfolio.'
  },

  pohorcore: {
    index: '02',
    accent: '#ff7448',
    kicker: 'Case study / Web Engineering',
    title: 'POHORCORE Storefront',
    lede: 'A fictional consumer-technology brand, built as a complete 14-page storefront prototype. No framework, no build step, no backend — just plain HTML, CSS and JavaScript with a motion layer and a full browse-to-order flow.',
    role: 'Design & Frontend Developer',
    timeline: '2026',
    focus: 'Commerce · Scroll-driven motion · UX',
    cover: { src: './assets/work/pohorcore-range.jpg', alt: 'POHORCORE home page showing fanned product cards for Aura One, Halo Watch, Aura Buds Pro and Tempo Home', tag: 'Real screenshots', caption: 'Home · product cards fan out on scroll', pos: '50% 54%' },
    steps: ['Design system', '14 pages', 'Cart & checkout', 'Local storage'],
    sections: [
      { k: 'The challenge', v: 'Build a storefront that feels finished across every touchpoint — home, shop, product, wishlist, cart, checkout, order confirmation, tracking, account, auth, about, contact and FAQ — while keeping the whole prototype lightweight and easy to run.' },
      { k: 'The approach', v: 'I built a shared design system in plain CSS and injected common header, footer, drawer and search components from JavaScript. Cart, wishlist, promo codes and orders use browser local storage. The home, shop and product pages add reveal-on-scroll scenes and pointer-driven card tilt with reduced-motion fallbacks.' },
      { k: 'The result', v: 'A 14-page static storefront with category and collection filters, product search, quick view, quantity and colour controls, a five-step checkout, order history and tracking. It runs on any static server and deploys as a static site.' }
    ],
    stack: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'LocalStorage', 'Scroll-driven motion'],
    links: [
      { label: 'Visit live store', href: 'https://pohorcore.vercel.app/', primary: true },
      { label: 'View on GitHub', href: 'https://github.com/chiranjib09/POHORCORE', primary: false }
    ],
    note: 'Screenshots from the live prototype. Fictional brand — products, prices and reviews are demo content.'
  },

  zola: {
    index: '03',
    accent: '#8d9bff',
    kicker: 'Case study / Brand & Visual Identity',
    title: 'Zola Adventures Rides',
    lede: 'A visual identity for an adventure-rides company — logo, colour system, typography and a set of guidelines that keeps the brand consistent across every touchpoint.',
    role: 'UI & Brand Designer',
    timeline: 'Feb 2025 — Apr 2025',
    focus: 'Identity · Typography · Guidelines',
    cover: { src: './assets/work/zola-cover.jpg', alt: '3D render of a matte black helmet with a periwinkle mountain emblem and flowing ribbons', tag: 'Custom 3D visual', caption: 'Brand hero concept · helmet, emblem and ribbon study' },
    sections: [
      { k: 'The challenge', v: 'An adventure-rides brand needed a clear visual voice: something that would feel consistent on product, marketing and social touchpoints, not just in a single logo file.' },
      { k: 'The approach', v: 'I designed the logo, defined colour schemes and selected typography, then documented how each element should be used. The system was packaged into practical brand guidelines.' },
      { k: 'The result', v: 'A reusable identity kit that gives the team a consistent visual language — logo, palette, type and rules that can be applied across new material without starting from scratch.' }
    ],
    stack: ['Brand Identity', 'Logo Design', 'Colour Systems', 'Typography', 'Brand Guidelines', 'Figma'],
    note: 'Role at Zola Adventures Rides, Guwahati · Feb 2025 — Apr 2025 · 3D and brand-board visuals are concept interpretations for this portfolio.'
  },

  meter: {
    index: '04',
    accent: '#ff6aa9',
    kicker: 'Case study / Product Design & APIs',
    title: 'Meter Registry System',
    lede: 'A field-friendly meter registration interface built with Flutter, backed by REST APIs so data can move between systems.',
    role: 'Software Application Developer',
    timeline: 'Jul 2022 — Aug 2022',
    focus: 'Public utility · Flutter · REST APIs',
    cover: { src: './assets/work/meter-cover.jpg', alt: '3D render of a smart electricity meter connected to a phone interface with glowing pink data lines', tag: 'Custom 3D visual', caption: 'Smart meter + mobile interface · custom 3D concept visual' },
    steps: ['Field flow', 'Flutter UI', 'REST APIs', 'Integration'],
    sections: [
      { k: 'The challenge', v: 'Meter registration interfaces need to stay clear and usable in field conditions. The system also had to connect to other services instead of holding data in isolation.' },
      { k: 'The approach', v: 'I created Meter Registry System user interfaces with the Flutter framework to improve usability for field applications, and designed and implemented web services using RESTful APIs for data integration between applications.' },
      { k: 'The result', v: 'A cleaner registration flow for field users, with connected services that exchange data across systems.' }
    ],
    stack: ['Flutter', 'REST APIs', 'UI Design', 'Data Integration'],
    note: 'Role at Assam Power Distribution Company Ltd., Guwahati · Jul 2022 — Aug 2022 · 3D and UI visuals are concept reconstructions.'
  }
};

/* --------------------------------------------------------------------------
   Case study visual galleries
   -------------------------------------------------------------------------- */
const EMBLEM_SVG = '<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 8 L112 104 H76 L66 76 L80 64 L60 42 L40 84 H10 Z" fill="currentColor"/><path d="M60 8 L74 32 L66 76 L80 64 L60 42 L68 28 Z" fill="rgba(8,8,18,.36)"/></svg>';

const VISUAL_HTML = {
  pohorcore: `
    <figure class="case__shot case__shot--wide">
      <div class="case__shot-media"><img src="./assets/work/pohorcore-hero.jpg" alt="POHORCORE home page hero with the headline Technology, Refined." loading="lazy" decoding="async"></div>
      <figcaption><strong>Home hero</strong>Sticky scroll scene · oversized type and motion</figcaption>
    </figure>
    <figure class="case__shot">
      <div class="case__shot-media"><img src="./assets/work/pohorcore-shop.jpg" alt="POHORCORE shop page with filters, sorting and product cards" loading="lazy" decoding="async"></div>
      <figcaption><strong>Shop</strong>Filters for category, price, colour and rating</figcaption>
    </figure>
    <figure class="case__shot">
      <div class="case__shot-media"><img src="./assets/work/pohorcore-product.jpg" alt="POHORCORE Aura One Headphones product page with gallery and buy panel" loading="lazy" decoding="async"></div>
      <figcaption><strong>Product detail</strong>Gallery, colour options, quantity and buy panel</figcaption>
    </figure>`,

  sattriya: `
    <figure class="vg">
      <div class="vg__panel">
        <div class="vg__head"><span class="vg__label">Pipeline</span><span class="vg__meta">4 stages</span></div>
        <div class="vg-pipe">
          <div class="vg-pipe__step"><i>01</i><strong>Capture</strong><span>Image &amp; video reference frames</span></div>
          <div class="vg-pipe__step"><i>02</i><strong>Annotate</strong><span>Labels and augmentation in Roboflow</span></div>
          <div class="vg-pipe__step"><i>03</i><strong>Train</strong><span>YOLOv5 / YOLOv8 in Google Colab</span></div>
          <div class="vg-pipe__step"><i>04</i><strong>Recognise</strong><span>Real-time inference with OpenCV</span></div>
        </div>
      </div>
      <figcaption><strong>How it works</strong>From source frames to real-time mudra recognition.</figcaption>
    </figure>
    <figure class="vg">
      <div class="vg__panel vg-detect">
        <div class="vg-detect__view">
          <img src="./assets/work/sattriya-cover.jpg" alt="Custom 3D mudra visual shown inside a detection frame with tracking corners" loading="lazy" decoding="async">
          <span class="vg-corner vg-corner--tl"></span><span class="vg-corner vg-corner--tr"></span><span class="vg-corner vg-corner--bl"></span><span class="vg-corner vg-corner--br"></span>
          <span class="vg-chip vg-chip--tl">Live inference</span>
          <span class="vg-chip vg-chip--br">Mudra · double-handed</span>
        </div>
        <div class="vg-detect__readout">
          <span class="vg__label">Model readout</span>
          <dl class="vg-readout">
            <div><dt>Task</dt><dd>Double-handed mudra recognition</dd></div>
            <div><dt>Models</dt><dd>YOLOv5 / YOLOv8</dd></div>
            <div><dt>Runtime</dt><dd>OpenCV · image + video</dd></div>
            <div><dt>Dataset</dt><dd>Roboflow · annotation &amp; augmentation</dd></div>
          </dl>
          <div class="vg-signal" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        </div>
      </div>
      <figcaption><strong>Detection concept</strong>Custom 3D visual paired with the recognition stack used in the project.</figcaption>
    </figure>`,

  zola: `
    <figure class="vg">
      <div class="vg__panel">
        <div class="vg__head"><span class="vg__label">Identity concept</span><span class="vg__meta">Mark · colour · type</span></div>
        <div class="vg-brand">
          <div class="vg-brand__mark">
            ${EMBLEM_SVG}
            <strong>ZOLA</strong>
            <span>ADVENTURES RIDES</span>
          </div>
          <div class="vg-brand__right">
            <div class="vg-swatches">
              <div class="vg-swatch"><i style="background:#8d9bff"></i><strong>Periwinkle</strong><span>#8D9BFF</span></div>
              <div class="vg-swatch"><i style="background:#3943a8"></i><strong>Cobalt</strong><span>#3943A8</span></div>
              <div class="vg-swatch"><i style="background:#d8c7ad"></i><strong>Sand</strong><span>#D8C7AD</span></div>
              <div class="vg-swatch"><i style="background:#0b0b10"></i><strong>Ink</strong><span>#0B0B10</span></div>
            </div>
            <div class="vg-type">
              <div><strong class="vg-type__display">Aa</strong><span>Syne<br>display</span></div>
              <div><strong class="vg-type__serif">Aa</strong><span>Instrument Serif<br>accent</span></div>
            </div>
          </div>
        </div>
      </div>
      <figcaption><strong>Brand system concept</strong>Original work covered logo, colour, typography and guidelines; this board is a concept interpretation.</figcaption>
    </figure>
    <figure class="vg">
      <div class="vg__panel">
        <div class="vg__head"><span class="vg__label">Identity in use</span><span class="vg__meta">Concept touchpoints</span></div>
        <div class="vg-touch">
          <div class="vg-touch__item vg-touch__item--card">
            <span class="vg-mini-mark">${EMBLEM_SVG}</span>
            <strong>ZOLA</strong>
            <small>ADVENTURES RIDES</small>
          </div>
          <div class="vg-touch__item vg-touch__item--poster">
            <span class="vg-touch__tag">RIDE<br>THE WILD</span>
            <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100 L54 38 L86 70 L118 22 L200 100 Z" fill="#161b4d" opacity=".55"/><path d="M0 100 L72 58 L104 80 L150 40 L200 100 Z" fill="#0b0b10" opacity=".88"/><path d="M108 100 C94 82 132 72 114 56 C102 46 128 38 120 26" fill="none" stroke="#f4f1ea" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9"/></svg>
          </div>
          <div class="vg-touch__item vg-touch__item--badge">
            <div class="vg-badge">${EMBLEM_SVG}<strong>ZOLA</strong><span>ADVENTURES RIDES</span></div>
          </div>
        </div>
      </div>
      <figcaption><strong>Touchpoint concepts</strong>Card, poster and badge studies built from the same mark and palette.</figcaption>
    </figure>`,

  meter: `
    <figure class="vg">
      <div class="vg__panel">
        <div class="vg__head"><span class="vg__label">Interface + integration</span><span class="vg__meta">Concept flow</span></div>
        <div class="vg-flow">
          <div class="vg-phone">
            <div class="vg-phone__top"><span>Meter Registry</span><i></i></div>
            <div class="vg-phone__body">
              <span class="vg-phone__eyebrow">Field registration</span>
              <div class="vg-field"><span>Consumer name</span><i></i></div>
              <div class="vg-field"><span>Consumer ID</span><i style="width:64%"></i></div>
              <div class="vg-field"><span>Meter number</span><i style="width:78%"></i></div>
              <div class="vg-field"><span>Ward / zone</span><i style="width:46%"></i></div>
              <div class="vg-phone__btn">Register meter <b>↗</b></div>
            </div>
          </div>
          <div class="vg-flow__map">
            <div class="vg-node"><span>01</span><strong>Flutter app</strong><small>Meter Registry interface</small></div>
            <div class="vg-link"><i></i><b>REST API</b></div>
            <div class="vg-node"><span>02</span><strong>Web services</strong><small>RESTful endpoints</small></div>
            <div class="vg-link"><i></i><b>Data</b></div>
            <div class="vg-node"><span>03</span><strong>Records</strong><small>Integration between systems</small></div>
          </div>
        </div>
      </div>
      <figcaption><strong>Flow concept</strong>Field app, REST endpoints and records shown as one connected workflow.</figcaption>
    </figure>
    <figure class="vg">
      <div class="vg__panel">
        <div class="vg__head"><span class="vg__label">Project pillars</span><span class="vg__meta">3 focus areas</span></div>
        <div class="vg-callouts">
          <div><span>◈</span><strong>Field-ready UI</strong><small>Clear form structure for registration on site.</small></div>
          <div><span>⇄</span><strong>REST APIs</strong><small>Web services for data exchange.</small></div>
          <div><span>⬡</span><strong>Integration</strong><small>Records connected between applications.</small></div>
        </div>
      </div>
      <figcaption><strong>What the work covered</strong>Interface design, API design and system integration.</figcaption>
    </figure>`
};

/* --------------------------------------------------------------------------
   Loader
   -------------------------------------------------------------------------- */
(function runLoader() {
  const loader = $('#loader');
  const num = $('#loaderNum');
  const bar = $('#loaderBar');
  if (!loader) return;

  let done = false;
  const start = performance.now();
  const duration = REDUCE ? 200 : 1350;

  function finish() {
    if (done) return;
    done = true;
    if (num) num.textContent = '100';
    if (bar) bar.style.transform = 'scaleX(1)';
    body.classList.remove('is-loading');
    body.classList.add('is-loaded');
    loader.setAttribute('aria-hidden', 'true');
    window.setTimeout(() => {
      loader.style.display = 'none';
    }, 850);
    window.dispatchEvent(new CustomEvent('portfolio:ready'));
  }

  function tick(now) {
    if (done) return;
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    if (num) num.textContent = String(Math.round(eased * 100)).padStart(3, '0');
    if (bar) bar.style.transform = `scaleX(${eased.toFixed(4)})`;
    if (p < 1) requestAnimationFrame(tick);
    else window.setTimeout(finish, 180);
  }

  requestAnimationFrame(tick);
  window.setTimeout(finish, 4500);
})();

/* --------------------------------------------------------------------------
   Scene bootstrap
   -------------------------------------------------------------------------- */
let sceneApi = null;
let activeIndex = -1;
let hoverAccent = null;
const sectionEls = $$('[data-section]');
const sectionIds = sectionEls.map((s) => s.dataset.section);

function currentSectionId() {
  return sectionIds[Math.max(0, activeIndex)] || 'home';
}

function applyAccent(hex) {
  root.style.setProperty('--accent', hex);
  if (sceneApi) sceneApi.setAccent(hex);
}

function resetAccent() {
  hoverAccent = null;
  applyAccent(SECTION_ACCENTS[currentSectionId()] || '#c9ff3d');
}

applyAccent(SECTION_ACCENTS.home);

import('./scene.js')
  .then(({ initScene }) => {
    try {
      sceneApi = initScene($('#webgl'));
      sceneApi.setSection(activeIndex);
      sceneApi.setAccent(hoverAccent || SECTION_ACCENTS[currentSectionId()] || '#c9ff3d');
    } catch (err) {
      console.warn('3D scene could not start:', err);
      body.classList.add('no-webgl');
    }
  })
  .catch((err) => {
    console.warn('3D scene could not load:', err);
    body.classList.add('no-webgl');
  });

/* --------------------------------------------------------------------------
   Scroll: progress, active section, header state
   -------------------------------------------------------------------------- */
const scrollBar = $('#scrollBar');
const header = $('#siteHeader');
const dots = $$('[data-dot]');
const navLinks = $$('[data-nav]');

function updateActive(index) {
  if (index === activeIndex) return;
  activeIndex = index;
  const id = currentSectionId();

  navLinks.forEach((a) => {
    const on = a.dataset.nav === id;
    a.classList.toggle('is-active', on);
    if (on) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  dots.forEach((a) => a.classList.toggle('is-active', a.dataset.dot === id));

  if (sceneApi) sceneApi.setSection(index);
  if (!hoverAccent) applyAccent(SECTION_ACCENTS[id] || '#c9ff3d');
}

let scrollTick = false;
function onScrollFrame() {
  scrollTick = false;
  const scrollY = window.scrollY || window.pageYOffset || 0;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  if (scrollBar) scrollBar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / max)).toFixed(4)})`;
  if (header) header.classList.toggle('is-scrolled', scrollY > 36);

  const mid = window.innerHeight * 0.46;
  let idx = 0;
  sectionEls.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= mid) idx = i;
  });
  // Make sure contact activates and the footer reveals when the page is at the very bottom
  if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
    idx = sectionEls.length - 1;
    const footer = $('.site-footer.reveal');
    if (footer) footer.classList.add('is-in');
  }
  updateActive(idx);
}

function requestScroll() {
  if (scrollTick) return;
  scrollTick = true;
  requestAnimationFrame(onScrollFrame);
}

window.addEventListener('scroll', requestScroll, { passive: true });
window.addEventListener('resize', requestScroll);
onScrollFrame();
updateActive(0);
window.addEventListener('portfolio:ready', requestScroll);

/* --------------------------------------------------------------------------
   Reveal on scroll
   -------------------------------------------------------------------------- */
(function setupReveal() {
  const els = $$('.reveal');
  if (REDUCE || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  els.forEach((el) => {
    const index = Array.from(el.parentElement ? el.parentElement.children : []).indexOf(el);
    el.style.setProperty('--d', `${Math.min(Math.max(index, 0), 5) * 60}ms`);
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px -2% 0px' }
  );
  els.forEach((el) => io.observe(el));
})();

/* --------------------------------------------------------------------------
   Mobile menu
   -------------------------------------------------------------------------- */
const menuBtn = $('#menuBtn');
const mobileMenu = $('#mobileMenu');

function setMenu(open) {
  body.classList.toggle('menu-open', open);
  if (menuBtn) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (mobileMenu) mobileMenu.setAttribute('aria-hidden', String(!open));
}

if (menuBtn) {
  menuBtn.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
}
$$('#mobileMenu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

/* --------------------------------------------------------------------------
   Case study panel
   -------------------------------------------------------------------------- */
const caseEl = $('#case');
const casePanel = $('#casePanel');
const caseContent = $('#caseContent');
const caseKicker = $('#caseKicker');
const caseCloseBtn = $('#caseClose');
let lastFocus = null;

function renderCase(p, id) {
  if (caseKicker) caseKicker.textContent = p.kicker;
  if (!caseContent) return;
  const coverHTML = p.cover
    ? `<figure class="case__cover">
        <img src="${p.cover.src}" alt="${p.cover.alt}" decoding="async"${p.cover.pos ? ` style="object-position:${p.cover.pos}"` : ''}>
        <span class="case__cover-tag"><i></i>${p.cover.tag}</span>
        <figcaption>${p.cover.caption}</figcaption>
      </figure>`
    : '';
  const galleryHTML = VISUAL_HTML[id] || '';
  caseContent.innerHTML = `
    ${coverHTML}
    <p class="case__index">${p.index} / 04 &nbsp;·&nbsp; ${p.focus}</p>
    <h2 class="case__title" id="caseTitle">${p.title}</h2>
    <p class="case__lede">${p.lede}</p>
    <div class="case__meta">
      <div><span>Role</span><strong>${p.role}</strong></div>
      <div><span>Timeline</span><strong>${p.timeline}</strong></div>
      <div><span>Focus</span><strong>${p.focus}</strong></div>
    </div>
    ${p.steps ? `<div class="case__steps" aria-label="Process">${p.steps.map((s, i) => `<span><i>0${i + 1}</i>${s}</span>`).join('')}</div>` : ''}
    ${galleryHTML ? `<div class="case__gallery" aria-label="Project visuals">${galleryHTML}</div>` : ''}
    ${p.sections.map((s) => `<section class="case__block"><h3>${s.k}</h3><p>${s.v}</p></section>`).join('')}
    <div class="case__stack">
      <span class="mini-label">Stack &amp; tools</span>
      <ul class="chips">${p.stack.map((t) => `<li>${t}</li>`).join('')}</ul>
    </div>
    ${p.links && p.links.length ? `<div class="case__links">${p.links.map((l) => `<a class="btn ${l.primary ? 'btn--accent' : 'btn--ghost'}" href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label} <span aria-hidden="true">↗</span></a>`).join('')}</div>` : ''}
    <p class="case__note">${p.note || ''}</p>
  `;
}

function openCase(id, trigger) {
  const p = PROJECTS[id];
  if (!p || !caseEl) return;
  lastFocus = trigger || document.activeElement;
  renderCase(p, id);
  if (casePanel) casePanel.style.setProperty('--case-accent', p.accent);
  caseEl.classList.add('is-open');
  caseEl.setAttribute('aria-hidden', 'false');
  body.classList.add('case-open');
  applyAccent(p.accent);
  if (sceneApi) {
    sceneApi.setAccent(p.accent);
    sceneApi.setBoost(true);
    window.setTimeout(() => sceneApi && sceneApi.setBoost(false), 260);
  }
  window.setTimeout(() => caseCloseBtn && caseCloseBtn.focus(), 80);
}

function closeCase() {
  if (!caseEl || !caseEl.classList.contains('is-open')) return;
  caseEl.classList.remove('is-open');
  caseEl.setAttribute('aria-hidden', 'true');
  body.classList.remove('case-open');
  resetAccent();
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
}

$$('.project').forEach((project) => {
  project.addEventListener('click', () => openCase(project.dataset.project, project));

  if (FINE_POINTER.matches) {
    project.addEventListener('pointerenter', () => {
      hoverAccent = project.dataset.accent || null;
      if (hoverAccent) applyAccent(hoverAccent);
    });
    project.addEventListener('pointerleave', () => {
      resetAccent();
    });
    project.addEventListener('focus', () => {
      hoverAccent = project.dataset.accent || null;
      if (hoverAccent) applyAccent(hoverAccent);
    });
    project.addEventListener('blur', () => {
      if (!body.classList.contains('case-open')) resetAccent();
    });
  }
});

if (caseCloseBtn) caseCloseBtn.addEventListener('click', closeCase);
$$('[data-case-close]').forEach((el) => el.addEventListener('click', closeCase));

if (caseEl) {
  caseEl.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusable = $$('a[href], button:not([disabled])', casePanel);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (body.classList.contains('case-open')) closeCase();
    else if (body.classList.contains('menu-open')) setMenu(false);
  }
});

/* Capability cards: shift the 3D accent on hover */
if (FINE_POINTER.matches) {
  $$('.cap').forEach((cap) => {
    cap.addEventListener('pointerenter', () => {
      hoverAccent = cap.dataset.accent || null;
      if (hoverAccent) applyAccent(hoverAccent);
    });
    cap.addEventListener('pointerleave', () => resetAccent());
  });
}

/* --------------------------------------------------------------------------
   Pulse control
   -------------------------------------------------------------------------- */
const pulseBtn = $('#pulseBtn');
function setPulse(on) {
  if (!pulseBtn) return;
  pulseBtn.classList.toggle('is-on', on);
  if (sceneApi) sceneApi.setBoost(on);
}

if (pulseBtn) {
  pulseBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (pulseBtn.setPointerCapture) {
      try { pulseBtn.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
    }
    setPulse(true);
  });
  ['pointerup', 'pointercancel', 'pointerleave', 'blur'].forEach((evt) => {
    pulseBtn.addEventListener(evt, () => setPulse(false));
  });
  pulseBtn.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      setPulse(true);
    }
  });
  pulseBtn.addEventListener('keyup', (e) => {
    if (e.key === ' ' || e.key === 'Enter') setPulse(false);
  });
}

/* --------------------------------------------------------------------------
   Copy email + toast
   -------------------------------------------------------------------------- */
const toast = $('#toast');
let toastTimer = 0;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-on');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-on'), 2800);
}

const copyBtn = $('#copyBtn');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL);
        showToast('Email copied — ' + EMAIL);
      } else {
        window.location.href = 'mailto:' + EMAIL;
      }
    } catch (err) {
      window.location.href = 'mailto:' + EMAIL;
    }
  });
}

/* --------------------------------------------------------------------------
   Cursor + pointer scene input
   -------------------------------------------------------------------------- */
const cursor = $('#cursor');
let curX = window.innerWidth / 2;
let curY = window.innerHeight / 2;
let targetX = curX;
let targetY = curY;
let cursorRunning = false;

if (FINE_POINTER.matches && !REDUCE && cursor) {
  root.classList.add('has-cursor');

  window.addEventListener(
    'pointermove',
    (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (sceneApi) {
        sceneApi.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
      }
      const interactive = e.target && e.target.closest ? e.target.closest('a, button, .cap, [data-magnetic]') : null;
      cursor.classList.toggle('is-hover', !!interactive);
      if (!cursorRunning) {
        cursorRunning = true;
        requestAnimationFrame(paintCursor);
      }
    },
    { passive: true }
  );

  function paintCursor() {
    curX += (targetX - curX) * 0.2;
    curY += (targetY - curY) * 0.2;
    cursor.style.setProperty('--cx', curX.toFixed(1) + 'px');
    cursor.style.setProperty('--cy', curY.toFixed(1) + 'px');
    if (Math.abs(targetX - curX) > 0.15 || Math.abs(targetY - curY) > 0.15) {
      requestAnimationFrame(paintCursor);
    } else {
      cursorRunning = false;
    }
  }

  cursor.style.setProperty('--cx', curX + 'px');
  cursor.style.setProperty('--cy', curY + 'px');

  document.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
} else {
  window.addEventListener(
    'pointermove',
    (e) => {
      if (sceneApi && e.pointerType === 'mouse') {
        sceneApi.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
      }
    },
    { passive: true }
  );
}

/* --------------------------------------------------------------------------
   Magnetic buttons
   -------------------------------------------------------------------------- */
if (FINE_POINTER.matches && !REDUCE) {
  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${(x * 0.12).toFixed(1)}px, ${(y * 0.22).toFixed(1)}px)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
    el.addEventListener('blur', () => {
      el.style.transform = '';
    });
  });
}

/* Close the mobile menu if the viewport becomes desktop */
const desktopQuery = window.matchMedia('(min-width: 1051px)');
if (desktopQuery.addEventListener) {
  desktopQuery.addEventListener('change', (e) => {
    if (e.matches) setMenu(false);
  });
}

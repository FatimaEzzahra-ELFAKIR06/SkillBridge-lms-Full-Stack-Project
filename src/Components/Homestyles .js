// ═══════════════════════════════════════════════════════
//  DESIGN TOKENS  ← change colors here, one place only
// ═══════════════════════════════════════════════════════
export const CLR = {
  green:       '#C7D9DD',
  greenMid:    '#8BBFC6',
  greenDark:   '#4A9AA2',
  navyDark:    '#0E1F3D',
  navyMid:     '#1A3263',
  orange:      '#F97316',
  bg:          '#F0F6F7',   // cool light page background
  bgWarm:      '#FFFBF0',   // warm cream for alternating sections
  white:       '#FFFFFF',
  text:        '#1C1917',
  textMid:     '#44403C',
  textSub:     '#78716C',
  border:      '#E8F0F2',
};

// ═══════════════════════════════════════════════════════
//  ALL CSS  ← injected into <head> once on page load
// ═══════════════════════════════════════════════════════
export const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap');

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* ── Scroll reveal animation ── */
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity .6s ease, transform .6s ease;
}
.reveal.visible { opacity: 1; transform: translateY(0); }

/* Staggered delay helpers */
.d1 { transition-delay: .1s !important; }
.d2 { transition-delay: .2s !important; }
.d3 { transition-delay: .3s !important; }
.d4 { transition-delay: .4s !important; }

/* ── Hero floating blobs ── */
@keyframes float1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-18px)} }
@keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(14px)} }
.float1 { animation: float1 7s ease-in-out infinite; }
.float2 { animation: float2 9s ease-in-out infinite; }

/* ── Hero entrance ── */
@keyframes heroIn {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── Nav links ── */
.nav-link {
  color: rgba(255,255,255,.85);
  text-decoration: none;
  font-weight: 600;
  font-size: .92rem;
  transition: color .2s;
}
.nav-link:hover { color: #C7D9DD; }

/* ── Category cards ── */
.cat-card {
  background: #fff;
  border-radius: 16px;
  padding: 26px 18px;
  text-align: center;
  cursor: pointer;
  border: 2px solid transparent;
  box-shadow: 0 2px 12px rgba(0,0,0,.07);
  transition: all .3s;
}
.cat-card:hover {
  transform: translateY(-6px);
  border-color: #C7D9DD;
  box-shadow: 0 12px 32px rgba(199,217,221,.25);
}

/* ── Course cards ── */
.course-card {
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0,0,0,.08);
  transition: all .3s;
}
.course-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 48px rgba(0,0,0,.14);
}

/* ── Testimonial cards ── */
.test-card {
  background: #fff;
  border-radius: 20px;
  padding: 28px;
  box-shadow: 0 4px 18px rgba(0,0,0,.06);
  border: 1px solid #E8F0F2;
  transition: all .3s;
}
.test-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 36px rgba(199,217,221,.15);
}

/* ── FAQ accordion ── */
.faq-item {
  background: #fff;
  border-radius: 12px;
  margin-bottom: 12px;
  overflow: hidden;
  border: 2px solid #E8F0F2;
  cursor: pointer;
  transition: border-color .25s;
}
.faq-item:hover { border-color: #C7D9DD; }
.faq-item.open  { border-color: #F97316; }

/* ── Buttons ── */

/* Green gradient — main CTA */
.btn-primary {
  background: linear-gradient(135deg, #C7D9DD, #4A9AA2);
  color: #0E1F3D;
  padding: 14px 32px;
  border-radius: 50px;
  border: none;
  font-size: 1rem;
  font-weight: 800;
  cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  box-shadow: 0 4px 20px rgba(199,217,221,.45);
  transition: all .2s;
  text-decoration: none;
  display: inline-block;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 28px rgba(199,217,221,.6);
}

/* Ghost — transparent with green border */
.btn-ghost {
  background: rgba(199,217,221,.1);
  backdrop-filter: blur(10px);
  color: #C7D9DD;
  padding: 14px 32px;
  border-radius: 50px;
  border: 2px solid rgba(199,217,221,.35);
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  text-decoration: none;
  display: inline-block;
  transition: all .2s;
}
.btn-ghost:hover {
  background: rgba(199,217,221,.2);
  border-color: rgba(199,217,221,.6);
  transform: translateY(-2px);
}

/* Orange — warm accent (View Course, Teach CTA) */
.btn-warm {
  background: linear-gradient(135deg, #F97316, #FB923C);
  color: #fff;
  padding: 10px 24px;
  border-radius: 50px;
  border: none;
  font-weight: 700;
  font-size: .9rem;
  cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  box-shadow: 0 4px 16px rgba(249,115,22,.35);
  transition: all .2s;
}
.btn-warm:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(249,115,22,.48);
}

/* ── Typography helpers ── */
.section-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 700;
  color: #1C1917;
  margin-bottom: 10px;
}
.section-sub {
  color: #78716C;
  font-size: 1rem;
  margin-bottom: 44px;
}

/* ── Responsive ── */
@media (max-width: 900px) {
  .hero-grid     { grid-template-columns: 1fr !important; }
  .about-grid    { grid-template-columns: 1fr !important; }
  .hero-right    { display: none !important; }
  .steps-row     { flex-direction: column !important; align-items: center !important; }
  .step-conn     { display: none !important; }
  .foot-grid     { grid-template-columns: 1fr 1fr !important; }
  .courses-grid  { grid-template-columns: repeat(2, 1fr) !important; }
}
@media (max-width: 600px) {
  .hide-mobile   { display: none !important; }
  .cat-grid      { grid-template-columns: repeat(2, 1fr) !important; }
  .courses-grid  { grid-template-columns: 1fr !important; }
  .foot-grid     { grid-template-columns: 1fr !important; }
  .test-grid     { grid-template-columns: 1fr !important; }
}
@media (min-width: 601px) {
  .show-mobile   { display: none !important; }
}
`;
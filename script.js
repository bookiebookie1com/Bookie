
:root {
  --black: #090909;
  --panel: #141414;
  --panel-light: #1c1c1c;
  --gold: #d6ad62;
  --gold-light: #f1d69b;
  --white: #f8f6f1;
  --muted: #aaa49a;
  --border: rgba(214,173,98,.22);
}

* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  background: var(--black);
  color: var(--white);
  font-family: "DM Sans", sans-serif;
  line-height: 1.6;
}
a { color: inherit; text-decoration: none; }
button, input, select, textarea { font: inherit; }
.site-header {
  min-height: 76px;
  padding: 0 7%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(8,8,8,.96);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 20;
}
.logo {
  font-size: 1.55rem;
  font-weight: 700;
  letter-spacing: 2px;
  color: var(--white);
}
.logo span { color: var(--gold); }
nav { display: flex; align-items: center; gap: 30px; }
nav a { color: #ddd; font-size: .9rem; transition: color .2s; }
nav a:hover { color: var(--gold); }
.nav-cta {
  border: 1px solid var(--gold);
  color: var(--gold);
  padding: 10px 17px;
  border-radius: 3px;
}
.menu-toggle {
  display: none;
  background: none;
  border: 0;
  color: var(--gold);
  font-size: 1.8rem;
}
.hero {
  min-height: 610px;
  position: relative;
  display: flex;
  align-items: center;
  padding: 90px 8%;
  background: url("https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=85") center/cover;
}
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(0,0,0,.92), rgba(0,0,0,.65) 48%, rgba(0,0,0,.2));
}
.hero-content { position: relative; max-width: 650px; z-index: 1; }
.eyebrow {
  color: var(--gold);
  font-size: .75rem;
  letter-spacing: 3px;
  font-weight: 700;
  margin-bottom: 15px;
}
h1, h2, h3 { line-height: 1.2; }
h1, h2 { font-family: "Playfair Display", serif; }
h1 { font-size: clamp(3rem, 7vw, 5.5rem); margin-bottom: 20px; }
h1 span { color: var(--gold-light); }
.hero-copy { color: #e0ded9; max-width: 520px; font-size: 1.05rem; }
.hero-actions { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 30px; }
.btn {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  border: 1px solid transparent;
  border-radius: 3px;
  padding: 13px 22px;
  font-weight: 700;
  cursor: pointer;
  transition: .2s;
}
.btn-gold { background: var(--gold); color: #17120a; }
.btn-gold:hover { background: var(--gold-light); transform: translateY(-2px); }
.btn-outline { border-color: rgba(255,255,255,.65); color: white; }
.btn-outline:hover { border-color: var(--gold); color: var(--gold); }
.hero-promise { margin-top: 45px; color: var(--gold-light); font-size: .75rem; letter-spacing: 2px; }
.trust-strip {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  padding: 27px 8%;
  background: #111;
  border-bottom: 1px solid var(--border);
  text-align: center;
}
.trust-strip div { display: flex; flex-direction: column; gap: 3px; }
.trust-strip strong { color: var(--gold); font-size: 1.45rem; }
.trust-strip span { color: var(--muted); font-size: .82rem; }
.section { padding: 85px 8%; }
.section-heading { margin-bottom: 30px; }
.section-heading h2, .booking-intro h2, .contact-section h2 { font-size: clamp(2rem,4vw,3rem); margin-bottom: 10px; }
.muted { color: var(--muted); }
.search-panel {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 18px;
  padding: 22px;
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 7px;
  margin-bottom: 30px;
}
label { display: flex; flex-direction: column; gap: 8px; color: #ddd; font-size: .88rem; }
input, select, textarea {
  width: 100%;
  color: var(--white);
  background: #0c0c0c;
  border: 1px solid #39342b;
  border-radius: 4px;
  padding: 13px 12px;
  outline: none;
}
input:focus, select:focus, textarea:focus { border-color: var(--gold); }
select option { background: #111; }
.hotel-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 22px; }
.hotel-card {
  overflow: hidden;
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 7px;
  transition: transform .25s, border-color .25s;
}
.hotel-card:hover { transform: translateY(-5px); border-color: var(--gold); }
.hotel-image { width: 100%; height: 205px; object-fit: cover; display: block; }
.hotel-info { padding: 19px; }
.hotel-info h3 { font-size: 1.15rem; margin-bottom: 5px; }
.hotel-city { color: var(--muted); font-size: .85rem; margin-bottom: 15px; }
.room-prices { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 15px 0; }
.room-price {
  padding: 9px;
  background: #0d0d0d;
  border: 1px solid #29251e;
  border-radius: 4px;
}
.room-price span { display: block; color: var(--muted); font-size: .72rem; }
.room-price strong { color: var(--gold-light); font-size: .9rem; }
.hotel-info .btn { width: 100%; padding: 11px; font-size: .88rem; }
.no-results { grid-column: 1/-1; padding: 35px; color: var(--muted); text-align: center; }
.how-section { background: #101010; }
.centered { text-align: center; }
.steps-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 17px; margin-top: 38px; }
.step-card { background: var(--panel); border: 1px solid var(--border); padding: 25px 20px; border-radius: 5px; }
.step-card span { color: var(--gold); font-size: 1.7rem; font-weight: 700; }
.step-card h3 { margin: 15px 0 9px; font-size: 1.05rem; }
.step-card p { color: var(--muted); font-size: .88rem; }
.booking-section { display: grid; grid-template-columns: .8fr 1.2fr; gap: 55px; align-items: start; }
.booking-intro p:not(.eyebrow) { color: var(--muted); }
.booking-note { margin-top: 25px; padding: 18px; border-left: 3px solid var(--gold); background: var(--panel); color: #c8c2b8; font-size: .88rem; }
.booking-note strong { color: var(--gold-light); }
.booking-form { background: var(--panel); padding: 27px; border: 1px solid var(--border); border-radius: 7px; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 17px; }
.full-width { grid-column: 1/-1; }
.price-summary { margin-top: 25px; padding: 20px; background: #0b0b0b; border: 1px solid var(--border); border-radius: 5px; }
.price-summary h3 { color: var(--gold-light); margin-bottom: 14px; }
.price-summary div { display: flex; justify-content: space-between; gap: 15px; padding: 8px 0; color: var(--muted); font-size: .9rem; border-bottom: 1px solid #25221d; }
.price-summary strong { color: var(--white); text-align: right; }
.price-summary .total-row { border: 0; padding-top: 15px; font-size: 1.05rem; color: var(--gold-light); }
.price-summary .total-row strong { color: var(--gold-light); font-size: 1.25rem; }
.price-summary small { display: block; color: var(--muted); margin-top: 10px; font-size: .75rem; }
.submit-btn { width: 100%; margin-top: 20px; }
.contact-section { text-align: center; background: #111; }
.contact-section p:not(.eyebrow) { color: var(--muted); margin: 10px 0 25px; }
.site-footer { padding: 35px 8%; text-align: center; background: #070707; border-top: 1px solid var(--border); }
.site-footer p { color: var(--gold); letter-spacing: 2px; font-size: .75rem; margin: 8px 0 15px; }
.site-footer small { display: block; color: var(--muted); font-size: .75rem; }
.footer-disclaimer { margin-top: 8px; }
@media (max-width: 950px) {
  .hotel-grid { grid-template-columns: repeat(2,1fr); }
  .steps-grid { grid-template-columns: repeat(2,1fr); }
  .booking-section { grid-template-columns: 1fr; gap: 30px; }
}
@media (max-width: 650px) {
  .site-header { padding: 0 5%; min-height: 68px; }
  .menu-toggle { display: block; }
  nav {
    display: none;
    position: absolute;
    top: 68px;
    left: 0;
    right: 0;
    background: #0b0b0b;
    padding: 20px 6%;
    flex-direction: column;
    align-items: stretch;
    gap: 17px;
    border-bottom: 1px solid var(--border);
  }
  nav.open { display: flex; }
  .hero { min-height: 570px; padding: 75px 6%; background-position: 60% center; }
  .hero-overlay { background: rgba(0,0,0,.72); }
  .hero-copy { font-size: .95rem; }
  .trust-strip { padding: 22px 4%; }
  .trust-strip strong { font-size: 1.15rem; }
  .trust-strip span { font-size: .68rem; }
  .section { padding: 60px 5%; }
  .search-panel { grid-template-columns: 1fr; padding: 16px; }
  .hotel-grid { grid-template-columns: 1fr; }
  .hotel-image { height: 220px; }
  .steps-grid { grid-template-columns: 1fr; }
  .booking-form { padding: 18px; }
  .form-grid { grid-template-columns: 1fr; }
  .full-width { grid-column: auto; }
  .hero-actions .btn { width: 100%; }
     }
     

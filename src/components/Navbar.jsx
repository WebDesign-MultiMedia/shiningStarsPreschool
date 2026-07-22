import { useEffect, useState } from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About Us', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Summer Camp', href: '#programs' },
  { label: 'Contact Us', href: '#contact' },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="top">
      <div className="navbar__top">
        <div className="container navbar__top-inner">
          <a href="tel:7184091316" className="navbar__top-item">📞 718-409-1316</a>
          <span className="navbar__top-item navbar__top-item--hide-mobile">1881 Bronxdale Ave., Bronx, NY 10462</span>
          <span className="navbar__top-item">Ages 2–5 &middot; Mon–Fri</span>
        </div>
      </div>
      <div className="container navbar__main">
        <a href="#top" className="navbar__brand">
          <span className="navbar__logo-mark">⭐</span>
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">Shining Stars</span>
            <span className="navbar__brand-sub">Preschool</span>
          </span>
        </a>

        <nav className={`navbar__links ${open ? 'navbar__links--open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary navbar__cta" onClick={() => setOpen(false)}>
            Schedule a Tour
          </a>
        </nav>

        <button
          className="navbar__toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export default Navbar;

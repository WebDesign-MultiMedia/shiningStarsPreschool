import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="container footer__inner">
        <div className="footer__col footer__brand">
          <div className="footer__logo">
            <span>⭐</span> Shining Stars Preschool
          </div>
          <p className="footer__tagline">Fostering the individuality of every child.</p>
        </div>

        <div className="footer__col">
          <h4>Contact</h4>
          <ul>
            <li>📍 1881 Bronxdale Ave., Bronx, NY 10462</li>
            <li><a href="tel:7184091316">📞 718-409-1316</a></li>
            <li><a href="mailto:starpolisher@optonline.net">✉️ starpolisher@optonline.net</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Hours</h4>
          <ul>
            <li>Full-Time: 8:00 AM – 6:00 PM</li>
            <li>Part-Time: 9:00 AM – 12:00 PM</li>
            <li>School Year: September – June</li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#programs">Programs &amp; Admissions</a></li>
            <li><a href="#curriculum">Curriculum</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>&copy; {year} Shining Stars Preschool. All rights reserved.</p>
        <p className="footer__demo-note">Demo redesign concept &mdash; not the live site.</p>
      </div>
    </footer>
  );
}

export default Footer;

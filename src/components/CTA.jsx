import './CTA.css';

function CTA() {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <div>
          <h2 className="cta__title">Ready to see if Shining Stars is right for your child?</h2>
          <p className="cta__text">Schedule a tour and meet our team — we'd love to show you around.</p>
        </div>
        <div className="cta__actions">
          <a href="tel:7184091316" className="btn btn-secondary">📞 Call 718-409-1316</a>
          <a href="#contact" className="btn btn-outline">Contact Us</a>
        </div>
      </div>
    </section>
  );
}

export default CTA;

import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero__stars" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="hero__star" style={{
            top: `${(i * 37) % 100}%`,
            left: `${(i * 53) % 100}%`,
            animationDelay: `${(i % 6) * 0.4}s`,
          }}>✦</span>
        ))}
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="section-eyebrow hero__eyebrow">Licensed Preschool &middot; Bronx, NY</span>
          <h1 className="hero__title">
            Fostering the individuality of every child.
          </h1>
          <p className="hero__subtitle">
            Every child is different and unique in their own way. Shining Stars
            builds a safe, nurturing, and intellectually stimulating environment
            where children ages 2–5 love to learn and grow.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn-primary">Schedule a Tour</a>
            <a href="#programs" className="btn btn-secondary">Explore Programs</a>
          </div>
          <div className="hero__trust">
            <div className="hero__trust-item">
              <strong>🛡️ Licensed &amp; Insured</strong>
            </div>
            <div className="hero__trust-item">
              <strong>👶 Ages 2–5</strong>
            </div>
            <div className="hero__trust-item">
              <strong>📷 Security Monitored</strong>
            </div>
          </div>
        </div>

        <div className="hero__art">
          <div className="hero__blob hero__blob--1">🧒</div>
          <div className="hero__blob hero__blob--2">👧</div>
          <div className="hero__blob hero__blob--3">🧑‍🎓</div>
          <div className="hero__blob hero__blob--4">👦</div>
          <div className="hero__sparkle hero__sparkle--1">✨</div>
          <div className="hero__sparkle hero__sparkle--2">⭐</div>
        </div>
      </div>

      <svg className="hero__wave" viewBox="0 0 1440 100" preserveAspectRatio="none">
        <path d="M0,40 C320,100 1120,0 1440,60 L1440,100 L0,100 Z" fill="var(--cream)" />
      </svg>
    </section>
  );
}

export default Hero;

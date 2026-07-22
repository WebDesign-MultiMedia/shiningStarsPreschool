import './Curriculum.css';

const SUBJECTS = [
  { icon: '📚', label: 'Literacy' },
  { icon: '🔬', label: 'Science' },
  { icon: '➕', label: 'Mathematics' },
  { icon: '🌎', label: 'Social Studies' },
  { icon: '💻', label: 'Technology' },
  { icon: '🎵', label: 'Music' },
  { icon: '🤸', label: 'Exercise' },
  { icon: '🎨', label: 'Arts & Crafts' },
  { icon: '📖', label: 'Storytelling' },
];

function Curriculum() {
  return (
    <section className="curriculum" id="curriculum">
      <div className="container curriculum__inner">
        <div className="curriculum__copy">
          <span className="section-eyebrow curriculum__eyebrow">Our Curriculum</span>
          <h2 className="curriculum__title">Play-based learning, built for real development</h2>
          <p className="curriculum__text">
            Our hands-on curriculum blends technology, literacy, science, social
            studies, math, music, exercise, storytelling, and arts &amp; crafts.
            Children explore both in groups and independently, with plenty of time
            in our private, enclosed outdoor playground.
          </p>
          <ul className="curriculum__list">
            <li>Developmentally appropriate, play-based instruction</li>
            <li>Progress reports twice a year to track growth</li>
            <li>Monthly newsletter &amp; calendar so families stay in the loop</li>
            <li>Private enclosed outdoor playground</li>
          </ul>
        </div>

        <div className="curriculum__grid">
          {SUBJECTS.map((s) => (
            <div className="curriculum__tile" key={s.label}>
              <span className="curriculum__tile-icon">{s.icon}</span>
              <span className="curriculum__tile-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Curriculum;

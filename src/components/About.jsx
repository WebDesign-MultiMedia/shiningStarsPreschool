import './About.css';

const POINTS = [
  {
    icon: '🌟',
    title: 'Child-centered philosophy',
    text: "We believe every child is different and unique, so our approach is tailored to each child's needs, character, and self-esteem.",
  },
  {
    icon: '🔒',
    title: 'Safe & secure campus',
    text: 'Our facility is fully licensed and insured, with an advanced security surveillance system throughout the school.',
  },
  {
    icon: '🎓',
    title: 'Experienced, qualified staff',
    text: 'Our teachers are dedicated to the education and early childhood development of every student in our care.',
  },
  {
    icon: '📈',
    title: 'Progress you can see',
    text: 'Families receive progress reports twice a year, plus a monthly newsletter and calendar of lessons and events.',
  },
];

function About() {
  return (
    <section className="about" id="about">
      <div className="container about__inner">
        <div className="about__header">
          <span className="section-eyebrow about__eyebrow">About Shining Stars</span>
          <h2 className="about__title">A place designed around your child's own way of learning.</h2>
          <p className="about__lead">
            Shining Stars Preschool is a fully licensed and insured pre-school serving
            children ages 2 to 5. Our goal is to offer the best enrichment program
            possible and prepare every child for a lifelong love of learning.
          </p>
        </div>

        <div className="about__grid">
          {POINTS.map((point) => (
            <div className="about__card" key={point.title}>
              <div className="about__card-icon">{point.icon}</div>
              <h3 className="about__card-title">{point.title}</h3>
              <p className="about__card-text">{point.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;

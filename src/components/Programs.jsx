import './Programs.css';

const PROGRAMS = [
  {
    icon: '🌞',
    color: 'yellow',
    title: 'Full-Time Preschool',
    schedule: '8:00 AM – 6:00 PM',
    text: 'A full day of play-based learning, meals, and rest time for children ages 2–5, September through June.',
  },
  {
    icon: '⏰',
    color: 'teal',
    title: 'Part-Time Preschool',
    schedule: '9:00 AM – 12:00 PM',
    text: 'A morning program covering the same core curriculum, ideal for families who need a shorter day.',
  },
  {
    icon: '🏕️',
    color: 'pink',
    title: 'Summer Camp',
    schedule: 'July – August',
    text: 'Themed activities, crafts, music, and special guests keep the fun (and learning) going all summer.',
  },
  {
    icon: '💻',
    color: 'purple',
    title: 'Virtual Learning Program',
    schedule: 'Monthly subscription',
    text: 'Interactive morning meetings, crafts, and music & movement videos for learning from home.',
  },
  {
    icon: '📹',
    color: 'navy',
    title: 'Day Cam',
    schedule: 'Optional add-on',
    text: 'Peace-of-mind video monitoring so parents can check in on their child throughout the day.',
  },
  {
    icon: '💿',
    color: 'yellow',
    title: 'Keepsake DVDs',
    schedule: 'End of year',
    text: 'A recorded keepsake of school year memories, performances, and special events.',
  },
];

function Programs() {
  return (
    <section className="programs" id="programs">
      <div className="container">
        <div className="programs__header">
          <span className="section-eyebrow programs__eyebrow">Programs</span>
          <h2 className="programs__title">Something for every family's schedule</h2>
          <p className="programs__lead">
            From full-day care to summer camp and virtual learning, we make it easy
            to find the right fit for your child.
          </p>
        </div>

        <div className="programs__grid">
          {PROGRAMS.map((program) => (
            <div className={`programs__card programs__card--${program.color}`} key={program.title}>
              <div className="programs__card-icon">{program.icon}</div>
              <h3 className="programs__card-title">{program.title}</h3>
              <span className="programs__card-schedule">{program.schedule}</span>
              <p className="programs__card-text">{program.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Programs;

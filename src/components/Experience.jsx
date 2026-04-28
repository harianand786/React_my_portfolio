import { useEffect, useRef } from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import './Experience.css';

const experiences = [
  {
    role: 'Frontend / Full Stack Intern',
    company: 'Designz Media',
    location: 'India',
    duration: '2026 – Present',
    type: 'Internship',
    achievements: [
      'Working on real-world web projects using React and modern frontend practices',
      'Developing responsive UI components with clean and maintainable code',
      'Collaborating with team members to implement client requirements',
      'Learning production-level workflows and debugging techniques',
    ]
  },
  // {
  //   role: 'Frontend Engineer',
  //   company: 'Personal Projects',
  //   location: 'coimbatore',
  //   duration: '2026 - Present',
  //   type: 'Full-time',
  //   achievements: [
  //     'Built a professional portfolio using React with modern UI/UX design',
  //     'Developed CRUD applications using localStorage for data management',
  //     'Implemented reusable components and structured project architecture',
  //     'Focused on performance optimization and responsive design',
  //   ],
  // },
  // {
  //   role: 'Web Development Learner',
  //   company: 'Self Learning',
  //   location: 'India',
  //   duration: '2024 – 2025',
  //   type: 'Training',
  //   achievements: [
  //     'Learned HTML, CSS, and JavaScript fundamentals',
  //     'Built small projects to understand core programming concepts',
  //     'Explored Git, version control, and development workflows',
  //     'Started journey into React and full stack development',
  //   ],
  // },
];

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag fade-in">Experience</span>
          <h2 className="section-title fade-in">Where I've Worked</h2>
          <p className="section-subtitle fade-in">
            5+ years building impactful products at world-class companies
          </p>
        </div>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <div
              key={exp.company}
              className="timeline__item fade-in"
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              {/* Timeline line & dot */}
              <div className="timeline__line">
                <div className="timeline__dot">
                  <Briefcase size={14} />
                </div>
                {i < experiences.length - 1 && <div className="timeline__connector" />}
              </div>

              {/* Experience Card */}
              <div className="exp__card float-card">
                <div className="exp__header">
                  <div>
                    <h3 className="exp__role">{exp.role}</h3>
                    <p className="exp__company">{exp.company}</p>
                  </div>
                  <span className="exp__badge">{exp.type}</span>
                </div>

                <div className="exp__meta">
                  <span className="exp__meta-item">
                    <Calendar size={13} />
                    {exp.duration}
                  </span>
                  <span className="exp__meta-item">
                    <MapPin size={13} />
                    {exp.location}
                  </span>
                </div>

                <ul className="exp__achievements">
                  {exp.achievements.map((ach) => (
                    <li key={ach} className="exp__achievement">
                      <CheckCircle2 size={14} className="exp__achievement-icon" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { ExternalLink, Code2, Star } from 'lucide-react';
import './Projects.css';

const projects = [
  {
    title: 'Personal Photography Website',
    description: 'A modern photography website built with HTML, CSS, and JavaScript featuring smooth scrolling, light mode, and minimal antigravity UI design.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    featured: true,
    color: '#3b82f6',
    emoji: '💼',
    stars: 12,
    github: 'https://github.com/yourusername/decide-us-photography',
    live: 'https://decide-us-photography.vercel.app/',
  },
  {
    title: 'Task Manager App (CRUD)',
    description: 'A task management application with add, edit, delete, and completion features using localStorage for persistence.',
    tags: ['React', 'JavaScript', 'LocalStorage'],
    color: '#10b981',
    emoji: '✅',
    stars: 8,
    github: 'https://github.com/yourusername/task-manager',
    live: '',
  },
  {
    title: 'Expense Tracker',
    description: 'A simple finance tracking app to monitor income and expenses with real-time balance updates.',
    tags: ['React', 'Hooks', 'CSS'],
    color: '#f59e0b',
    emoji: '💰',
    stars: 10,
    github: 'https://github.com/yourusername/expense-tracker',
    live: '',
  },
  {
    title: 'Responsive Landing Page',
    description: 'A clean and modern landing page design converted from UI concept to code with full responsiveness.',
    tags: ['HTML', 'CSS', 'Flexbox'],
    color: '#8b5cf6',
    emoji: '🌐',
    stars: 6,
    github: 'https://github.com/yourusername/landing-page',
    live: '',
  },
  {
    title: 'React Components Library',
    description: 'A collection of reusable UI components like buttons, cards, and modals built for practice and scalability.',
    tags: ['React', 'Reusable Components'],
    color: '#ef4444',
    emoji: '🧩',
    stars: 9,
    github: 'https://github.com/yourusername/components-library',
    live: '',
  },
];

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="section section-alt" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag fade-in">Projects</span>
          <h2 className="section-title fade-in">Featured Work</h2>
          <p className="section-subtitle fade-in">
            A selection of projects I'm proud of — from side projects to production apps
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`project__card float-card fade-in ${project.featured ? 'project__card--featured' : ''}`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="project__icon-area" style={{ '--project-color': project.color }}>
                <span className="project__emoji">{project.emoji}</span>
                {project.featured && (
                  <span className="project__featured-badge">Featured</span>
                )}
              </div>

              <div className="project__body">
                <div className="project__header">
                  <h3 className="project__title">{project.title}</h3>
                  <div className="project__stars">
                    <Star size={12} />
                    <span>{project.stars}</span>
                  </div>
                </div>

                <p className="project__description">{project.description}</p>

                <div className="project__tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="project__tag">{tag}</span>
                  ))}
                </div>

                <div className="project__links">
                  <a href={project.github} className="project__link" target="_blank" rel="noreferrer">
                    <Code2 size={15} />
                    Code
                  </a>
                  <a href={project.live} className="project__link project__link--primary" target="_blank" rel="noreferrer">
                    <ExternalLink size={15} />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="projects__cta fade-in">
          <a href="https://github.com" className="btn btn-secondary" target="_blank" rel="noreferrer">
            <Code2 size={16} />
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { Download, Coffee, Code2, Palette } from 'lucide-react';
import './About.css';
import profileImg from '../assets/hariblack.webp';

const highlights = [
  { icon: Code2, label: 'Clean Code', desc: 'Writing maintainable, scalable code is my craft' },
  { icon: Palette, label: 'Design-First', desc: 'Every pixel matters, every interaction counts' },
  { icon: Coffee, label: 'Always Learning', desc: 'Staying ahead with modern tools and practices' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.15 }
    );
    sectionRef.current?.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section" ref={sectionRef}>
      <div className="container about__grid">
        {/* Image side */}
        <div className="about__visual fade-in">
          <div className="about__avatar-wrapper">
            <div className="about__avatar">
              <img
                src={profileImg}
                alt="Hariharan"
                className="about__avatar-img"
              />
            </div>
            <div className="about__chip about__chip--tl float-card">
              <span className="about__chip-icon">🚀</span>
              <div>
                <p className="about__chip-title">React Developer</p>
                <p className="about__chip-sub">1 years</p>
              </div>
            </div>
            <div className="about__chip about__chip--br float-card">
              <span className="about__chip-icon">⭐</span>
              <div>
                <p className="about__chip-title">Top Rated</p>
                <p className="about__chip-sub">on Upwork</p>
              </div>
            </div>
          </div>
        </div>

        {/* Text side */}
        <div className="about__text">
          <div className="section-header" style={{ textAlign: 'left', marginBottom: 32 }}>
            <span className="section-tag fade-in">About Me</span>
            <h2 className="section-title fade-in"> My experiences<br /> and purpose</h2>
          </div>

          <p className="about__para fade-in">
            I’m a full-stack developer focused on building clean, efficient, and user-friendly web applications.
            I enjoy working with modern technologies like React on the frontend and backend frameworks to create complete, scalable solutions.
          </p>
          <p className="about__para fade-in">
            I’m passionate about learning new tools, improving my problem-solving skills, and turning ideas into real-world projects.
            I pay attention to performance, design, and user experience to deliver quality work.          </p>

          <div className="about__highlights fade-in">
            {highlights.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="about__highlight">
                <div className="about__highlight-icon">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="about__highlight-title">{label}</p>
                  <p className="about__highlight-desc">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="/Hariharan_A_Resume.pdf"
            className="btn btn-primary fade-in"
            download
            style={{ marginTop: 8 }}
          >
            <Download size={16} />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

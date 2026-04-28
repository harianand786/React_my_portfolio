import { useEffect, useRef } from 'react';
import { ArrowDown, Code2, Globe, Share2, Mail } from 'lucide-react';
import './Hero.css';

const socials = [
  { icon: Code2, href: 'https://github.com', label: 'GitHub' },
  { icon: Globe, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Share2, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Mail, href: '#contact', label: 'Email' },
];

const stats = [
  { value: '5+', label: 'Years Experience' },
  { value: '40+', label: 'Projects Built' },
  { value: '20+', label: 'Happy Clients' },
  { value: '99%', label: 'Satisfaction' },
];

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const onMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty('--mx', `${x}%`);
      el.style.setProperty('--my', `${y}%`);
    };

    el.addEventListener('mousemove', onMouseMove);
    return () => el.removeEventListener('mousemove', onMouseMove);
  }, []);

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />

      <div className="container hero__content">


        <h1 className="hero__title fade-in visible" style={{ animationDelay: '0.1s' }}>
          Hi, I'm Hariharan A<br />
          <span className="hero__title-accent">Junior Full Stack Developer</span>
        </h1>

        <p className="hero__subtext fade-in visible" style={{ animationDelay: '0.2s' }}>
          I craft elegant digital experiences where beautiful design meets powerful engineering.
          Specializing in React, Node.js, and modern UI/UX design.
        </p>

        <div className="hero__actions fade-in visible" style={{ animationDelay: '0.3s' }}>
          <a href="#projects" className="btn btn-primary" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
            View My Work
            <ArrowDown size={16} />
          </a>
          <a href="#contact" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
            Let's Talk
          </a>
        </div>

        <div className="hero__socials fade-in visible" style={{ animationDelay: '0.4s' }}>
          {socials.map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} className="hero__social-link" aria-label={label}>
              <Icon size={18} />
            </a>
          ))}
        </div>

        <div className="hero__stats fade-in visible" style={{ animationDelay: '0.5s' }}>
          {stats.map((stat) => (
            <div key={stat.label} className="hero__stat">
              <span className="hero__stat-value">{stat.value}</span>
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <button className="hero__scroll-indicator" onClick={scrollToAbout} aria-label="Scroll down">
        <ArrowDown size={20} />
      </button>
    </section>
  );
}

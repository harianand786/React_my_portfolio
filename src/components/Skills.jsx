import React from 'react';
import './Skills.css';

const sliderIcons = [
  { name: 'Claude', icon: 'fa-solid fa-wand-magic-sparkles', color: '#D97757' },
  { name: 'Chat GPT', icon: 'fa-solid fa-robot', color: '#10A37F' },
  { name: 'React', icon: 'fa-brands fa-react', color: '#61DAFB' },
  { name: 'HTML', icon: 'fa-brands fa-html5', color: '#E34F26' },
  { name: 'CSS', icon: 'fa-brands fa-css3-alt', color: '#1572B6' },
  { name: 'Stitch', icon: 'fa-solid fa-code-merge', color: '#8855FF' },
];

const SliderGroup = () => (
  <div className="icon-slider-group">
    {sliderIcons.map((item, idx) => (
      <div className="icon-slide" key={idx}>
        <div className="icon-circle">
          <i className={item.icon} style={{ color: item.color }}></i>
        </div>
        <span className="icon-name">{item.name}</span>
      </div>
    ))}
  </div>
);

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag fade-in">Skills & Tools</span>
          <h2 className="section-title fade-in">Technologies I Use</h2>
          <p className="section-subtitle fade-in">
            A curated stack focused on modern development and AI
          </p>
        </div>

        <div className="icon-slider-container fade-in">
          <div className="icon-slider-track">
            {/* 3 identical groups to ensure a seamless infinite scrolling loop */}
            <SliderGroup />
            <SliderGroup />
            <SliderGroup />
          </div>
        </div>
      </div>
    </section>
  );
}

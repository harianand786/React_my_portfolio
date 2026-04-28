import React, { useMemo } from 'react';
import './toolsSlider.css';

const DEFAULT_TOOLS = [
  { name: 'React', accent: '#61DAFB' },
  { name: 'JavaScript', accent: '#F7DF1E' },
  { name: 'TypeScript', accent: '#3178C6' },
  { name: 'HTML5', accent: '#E34F26' },
  { name: 'CSS3', accent: '#1572B6' },
  { name: 'Vite', accent: '#A855F7' },
  { name: 'Node.js', accent: '#22C55E' },
  { name: 'Git', accent: '#F97316' },
  { name: 'GitHub', accent: '#111827' },
  { name: 'Figma', accent: '#A21CAF' },
  { name: 'VS Code', accent: '#3B82F6' },
  { name: 'Postman', accent: '#FB923C' },
  { name: 'ChatGPT', accent: '#10A37F' },
  { name: 'Claude', accent: '#D97757' },
];

function getInitials(name) {
  const cleaned = String(name || '').trim();
  if (!cleaned) return '?';
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function ToolCard({ tool }) {
  return (
    <div className="toolsSlider__card" role="listitem" aria-label={tool.name}>
      <div className="toolsSlider__logo" aria-hidden="true">
        <span
          className="toolsSlider__logoInner"
          style={{ '--tools-accent': tool.accent }}
        >
          {getInitials(tool.name)}
        </span>
      </div>
      <div className="toolsSlider__name">{tool.name}</div>
    </div>
  );
}

export default function ToolsSlider({ tools = DEFAULT_TOOLS, speedSeconds = 28 }) {
  const safeTools = useMemo(() => {
    const arr = Array.isArray(tools) ? tools.filter(Boolean) : [];
    return arr.length ? arr : DEFAULT_TOOLS;
  }, [tools]);

  return (
    <section id="skills" className="toolsSlider">
      <div className="toolsSlider__container">
        <header className="toolsSlider__header">
          <h2 className="toolsSlider__title">Tools Known</h2>
          <p className="toolsSlider__subtitle">
            A focused set of tools I use to design, build, and ship modern interfaces.
          </p>
        </header>

        <div className="toolsSlider__viewport" aria-label="Tools known slider">
          <div
            className="toolsSlider__track"
            style={{ '--tools-duration': `${Number(speedSeconds) || 28}s` }}
          >
            <div className="toolsSlider__group" role="list" aria-label="Tools list">
              {safeTools.map((tool) => (
                <ToolCard key={`a-${tool.name}`} tool={tool} />
              ))}
            </div>
            <div
              className="toolsSlider__group"
              role="list"
              aria-hidden="true"
              aria-label="Tools list duplicate"
            >
              {safeTools.map((tool) => (
                <ToolCard key={`b-${tool.name}`} tool={tool} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


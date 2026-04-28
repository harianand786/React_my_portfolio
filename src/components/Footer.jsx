import { Code2, Globe, Share2, Heart, ArrowUp } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="divider" />
      <div className="container footer__inner">
        <div className="footer__left">
          <div className="footer__logo">
            <span className="footer__logo-mark">HN</span>
            <span className="footer__logo-text">Hariharan A</span>
          </div>
          <p className="footer__tagline">Building digital experiences with purpose.</p>
        </div>

        <div className="footer__center">
          <p className="footer__copy">
            Made with <Heart size={5} className="footer__heart" /> Coimbatore, Tamil Nadu
          </p>
          <p className="footer__copy-year">© {new Date().getFullYear()} Hariharan A. All rights reserved.</p>
        </div>

        <div className="footer__right">
          <div className="footer__socials">
            <a href="https://github.com" className="footer__social" aria-label="GitHub" target="_blank" rel="noreferrer">
              <Code2 size={17} />
            </a>
            <a href="https://linkedin.com" className="footer__social" aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <Globe size={17} />
            </a>
            <a href="https://twitter.com" className="footer__social" aria-label="Twitter" target="_blank" rel="noreferrer">
              <Share2 size={17} />
            </a>
          </div>
          <button id="scroll-top-btn" className="footer__scroll-top" onClick={scrollTop} aria-label="Scroll to top">
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}

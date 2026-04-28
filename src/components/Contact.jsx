import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import './Contact.css';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'aharianand@gmail.com', href: 'mailto:aharianand@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 9876543210', href: 'tel:+91 9876543210' },
  { icon: MapPin, label: 'Location', value: 'Coimbatore', href: null },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));
    setSending(false);
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag fade-in">Contact</span>
          <h2 className="section-title fade-in">Let's Work Together</h2>
          <p className="section-subtitle fade-in">
            Have a project in mind? I'd love to hear about it.
          </p>
        </div>

        <div className="contact__grid">
          {/* Left Info */}
          <div className="contact__info fade-in">
            <div className="contact__info-card float-card">
              <h3 className="contact__info-title">Get in touch</h3>
              <p className="contact__info-desc">
                Open to freelance projects, full-time roles, and exciting collaborations.
                Response within 24 hours guaranteed.
              </p>

              <div className="contact__info-items">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="contact__info-item">
                    <div className="contact__info-icon">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="contact__info-label">{label}</p>
                      {href ? (
                        <a href={href} className="contact__info-value">{value}</a>
                      ) : (
                        <p className="contact__info-value">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact__availability">
                <span className="contact__avail-dot" />
                <span>Currently available for new projects</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="contact__form-wrapper fade-in">
            {submitted ? (
              <div className="contact__success float-card">
                <div className="contact__success-icon">
                  <CheckCircle size={40} />
                </div>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out. I'll get back to you within 24 hours.</p>
                <button className="btn btn-secondary" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact__form float-card" onSubmit={handleSubmit} noValidate>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="contact-name" className="contact__label">Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="contact__input"
                      required
                    />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="contact-email" className="contact__label">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="contact__input"
                      required
                    />
                  </div>
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-subject" className="contact__label">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className="contact__input"
                    required
                  />
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-message" className="contact__label">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, timeline, and budget..."
                    className="contact__input contact__textarea"
                    rows={5}
                    required
                  />
                </div>

                <button
                  id="contact-submit"
                  type="submit"
                  className={`btn btn-primary contact__submit ${sending ? 'contact__submit--sending' : ''}`}
                  disabled={sending}
                >
                  {sending ? (
                    <>
                      <span className="contact__spinner" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

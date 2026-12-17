import { useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, Loader2, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  botcheck: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }
  return errors;
}

export default function Contact() {
  const [ref, isVisible] = useReveal();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (form.botcheck) {
      return;
    }

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: 'error', message: 'Please review the highlighted fields before sending.' });
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!accessKey) {
      setStatus({
        type: 'error',
        message:
          'The contact form is not configured yet. Please reach out directly by email or LinkedIn.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          from_name: 'Portfolio Contact Form',
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent successfully.',
        });
        setForm(INITIAL_FORM);
        setErrors({});
      } else {
        setStatus({
          type: 'error',
          message: data.message || 'Unable to send message right now. Please try emailing directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while sending your message. Please try again or email directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Let&apos;s connect</h2>
          <p className="section-subtitle">
            Interested in discussing an entry-level developer opportunity or collaborating on a project? Send a note below or reach out directly.
          </p>
        </div>

        <div className="contact-grid">
          <div className="card contact-info">
            <h3 className="contact-info-title">Direct channels</h3>
            <p className="contact-info-copy">
              Based in {PROFILE.location}. I welcome conversations about software development roles, learning opportunities, and meaningful projects.
            </p>

            <div className="contact-links">
              <a href={`mailto:${PROFILE.email}`} className="contact-link-card">
                <span className="contact-link-icon icon-purple" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <span>
                  <span className="contact-link-label">Email</span>
                  <span className="contact-link-value">{PROFILE.email}</span>
                </span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-card"
              >
                <span className="contact-link-icon icon-blue" aria-hidden="true">
                  <ExternalLink size={18} />
                </span>
                <span>
                  <span className="contact-link-label">LinkedIn</span>
                  <span className="contact-link-value">linkedin.com/in/jerusha-n-338b98321</span>
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>

              <div className="contact-link-card">
                <span className="contact-link-icon icon-coral" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <span>
                  <span className="contact-link-label">Location</span>
                  <span className="contact-link-value">{PROFILE.location}</span>
                </span>
              </div>
            </div>
          </div>

          <form className="card contact-form" onSubmit={handleSubmit} noValidate>
            <input
              type="text"
              name="botcheck"
              value={form.botcheck}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="honeypot-field"
              aria-hidden="true"
            />

            <div className="form-row">
              <div className="field-group">
                <label htmlFor="contact-name" className="field-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  autoComplete="name"
                  className={`field-input ${errors.name ? 'has-error' : ''}`}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  required
                />
                {errors.name && (
                  <p id="error-name" className="field-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="field-group">
                <label htmlFor="contact-email" className="field-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className={`field-input ${errors.email ? 'has-error' : ''}`}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  required
                />
                {errors.email && (
                  <p id="error-email" className="field-error">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="contact-subject" className="field-label">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Opportunity or project inquiry"
                className={`field-input ${errors.subject ? 'has-error' : ''}`}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'error-subject' : undefined}
                required
              />
              {errors.subject && (
                <p id="error-subject" className="field-error">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="contact-message" className="field-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className={`field-input field-textarea ${errors.message ? 'has-error' : ''}`}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                required
              />
              {errors.message && (
                <p id="error-message" className="field-error">
                  {errors.message}
                </p>
              )}
            </div>

            {status.type !== 'idle' && (
              <div
                className={`form-status ${status.type === 'success' ? 'is-success' : 'is-error'}`}
                role={status.type === 'error' ? 'alert' : 'status'}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 size={18} aria-hidden="true" />
                ) : (
                  <AlertCircle size={18} aria-hidden="true" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 size={17} className="spin" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={17} aria-hidden="true" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

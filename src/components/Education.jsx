import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Education.css';

export default function Education() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="education" className="section section-band-lavender">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">Academic journey</h2>
        </div>

        <div className="education-timeline">
          {EDUCATION.map((item) => (
            <article key={item.institution} className="card education-card">
              <div className="edu-marker" aria-hidden="true">
                <GraduationCap size={22} />
              </div>

              <div className="edu-content">
                <div className="edu-top">
                  <div>
                    <h3 className="edu-degree">{item.degree}</h3>
                    <p className="edu-institution">{item.institution}</p>
                  </div>
                  <div className="edu-meta">
                    <span className="edu-period">{item.period}</span>
                    <span className="edu-score">{item.score}</span>
                  </div>
                </div>
                <p className="edu-focus">{item.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

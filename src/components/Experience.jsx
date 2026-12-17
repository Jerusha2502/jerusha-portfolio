import { BookOpen } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Experience.css';

export default function Experience() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="experience" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">Experience</span>
          <h2 className="section-title">Tutoring &amp; transferable skills</h2>
        </div>

        {EXPERIENCE.map((item) => (
          <article key={item.role} className="card experience-card">
            <div className="exp-header">
              <div className="exp-title-group">
                <div className="exp-icon" aria-hidden="true">
                  <BookOpen size={22} />
                </div>
                <div>
                  <h3 className="exp-role">{item.role}</h3>
                  <p className="exp-audience">{item.audience}</p>
                </div>
              </div>
              <span className="exp-duration">{item.duration}</span>
            </div>

            <div className="exp-skills" aria-label="Skills developed while tutoring">
              {item.skills.map((skill) => (
                <span key={skill} className="exp-chip">
                  {skill}
                </span>
              ))}
            </div>

            <div className="exp-note">
              <strong className="exp-note-label">Why it matters in software development: </strong>
              <span>{item.transferableNote}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

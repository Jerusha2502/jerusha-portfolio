import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Certifications.css';

export default function Certifications() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="certifications" className="section section-band-soft">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">Certifications</span>
          <h2 className="section-title">Completed certification</h2>
        </div>

        <div className="cert-grid">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.title} className="card cert-card">
              <div className="cert-icon" aria-hidden="true">
                <Award size={24} />
              </div>
              <div>
                <span className="cert-label">Course Certificate</span>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

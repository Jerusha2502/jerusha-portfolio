import { TECH_ICONS } from '../assets/icons';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Skills.css';

export default function Skills() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="skills" className="section section-band-soft">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">Technical Skills</span>
          <h2 className="section-title">Tools &amp; technologies I build with</h2>
          <p className="section-subtitle">
            Languages, web and Android development stacks, databases, and LLM API integration applied across my coursework and academic projects.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => (
            <article key={category.id} className={`card skill-card tone-${category.tone}`}>
              <div className="skill-card-head">
                <span className="skill-dot" aria-hidden="true" />
                <h3 className="skill-card-title">{category.title}</h3>
              </div>

              <ul className="skill-items">
                {category.items.map((item) => {
                  const iconSrc = item.icon ? TECH_ICONS[item.icon] : null;
                  return (
                    <li key={`${category.id}-${item.name}`} className="skill-chip">
                      {iconSrc && (
                        <img
                          src={iconSrc}
                          alt=""
                          width={20}
                          height={20}
                          className="skill-icon"
                          aria-hidden="true"
                        />
                      )}
                      <span className="skill-chip-text">
                        <span>{item.name}</span>
                        {item.sublabel && <span className="skill-sublabel"> ({item.sublabel})</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

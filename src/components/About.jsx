import { Award, Layers, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './About.css';

export default function About() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="about" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">Thoughtful, curious, and ready to build</h2>
        </div>

        <div className="bento-grid">
          <article className="card bento-tile bento-story">
            <div className="bento-story-body">
              <h3 className="bento-heading">Who I am</h3>
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index} className="bento-text">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="bento-traits" aria-label="Personal strengths">
              {PROFILE.traits.map((trait) => (
                <span key={trait} className="bento-trait-pill">
                  {trait}
                </span>
              ))}
            </div>
          </article>

          <article className="card bento-tile bento-peach">
            <div className="bento-icon icon-peach" aria-hidden="true">
              <Award size={20} />
            </div>
            <span className="bento-kicker">Academic Track</span>
            <h3 className="bento-stat">BCA · SGPA 8.67</h3>
            <p className="bento-small">
              Mount Carmel College, Bengaluru (2024–2027), building strong computer applications fundamentals.
            </p>
          </article>

          <article className="card bento-tile bento-blue">
            <div className="bento-icon icon-blue" aria-hidden="true">
              <Layers size={20} />
            </div>
            <span className="bento-kicker">Hands-On Focus</span>
            <h3 className="bento-stat">Android &amp; Full-Stack</h3>
            <p className="bento-small">
              Practical team projects spanning Java/XML mobile interfaces and PHP, Node.js, and MySQL web apps.
            </p>
          </article>

          <article className="card bento-tile bento-mint">
            <div className="bento-icon icon-mint" aria-hidden="true">
              <Sparkles size={20} />
            </div>
            <span className="bento-kicker">AI Exploration</span>
            <h3 className="bento-stat">LLM API Integration</h3>
            <p className="bento-small">
              Integrated the Groq API into an accessibility search module to deliver helpful, responsive answers.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ArrowRight, Code2, Cpu, ExternalLink, MapPin, Smartphone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './Hero.css';

const VISUAL_TABS = [
  { id: 'code', label: 'Profile.json' },
  { id: 'focus', label: 'Build Focus' },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState('code');

  return (
    <section id="top" className="hero">
      <div className="hero-shape shape-lavender" aria-hidden="true" />
      <div className="hero-shape shape-peach" aria-hidden="true" />
      <div className="hero-shape shape-blue" aria-hidden="true" />
      <div className="hero-shape shape-mint" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-badges">
            <span className="hero-pill hero-pill-mint">
              <span className="pill-dot" aria-hidden="true" />
              Seeking entry-level software developer roles
            </span>
            <span className="hero-pill hero-pill-soft">
              <MapPin size={14} aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>

          <h1 className="hero-title">{PROFILE.heroGreeting}</h1>
          <p className="hero-role">{PROFILE.roleTitle}</p>
          <p className="hero-intro">{PROFILE.heroIntro}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Explore My Projects
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Let&apos;s Connect
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside className="hero-visual" aria-label="Developer profile visual card">
          <div className="studio-card">
            <div className="studio-bar">
              <div className="studio-dots" aria-hidden="true">
                <span className="s-dot s-dot-coral" />
                <span className="s-dot s-dot-peach" />
                <span className="s-dot s-dot-mint" />
              </div>

              <div className="studio-tabs" role="tablist" aria-label="Developer card views">
                {VISUAL_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`studio-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {activeTab === 'code' ? (
              <pre className="studio-code">
                <code>
                  <span className="c-punct">{'{'}</span>
                  {'\n'}
                  {'  '}
                  <span className="c-key">&quot;developer&quot;</span>
                  <span className="c-punct">: </span>
                  <span className="c-str">&quot;N. Jerusha&quot;</span>
                  <span className="c-punct">,</span>
                  {'\n'}
                  {'  '}
                  <span className="c-key">&quot;education&quot;</span>
                  <span className="c-punct">: </span>
                  <span className="c-str">&quot;BCA (2024–2027)&quot;</span>
                  <span className="c-punct">,</span>
                  {'\n'}
                  {'  '}
                  <span className="c-key">&quot;languages&quot;</span>
                  <span className="c-punct">: [</span>
                  {'\n'}
                  {'    '}
                  <span className="c-str">&quot;Java&quot;</span>
                  <span className="c-punct">, </span>
                  <span className="c-str">&quot;C&quot;</span>
                  <span className="c-punct">, </span>
                  <span className="c-str">&quot;JavaScript&quot;</span>
                  <span className="c-punct">,</span>
                  {'\n'}
                  {'    '}
                  <span className="c-str">&quot;PHP&quot;</span>
                  <span className="c-punct">, </span>
                  <span className="c-str">&quot;SQL&quot;</span>
                  {'\n'}
                  {'  '}
                  <span className="c-punct">],</span>
                  {'\n'}
                  {'  '}
                  <span className="c-key">&quot;platforms&quot;</span>
                  <span className="c-punct">: [</span>
                  {'\n'}
                  {'    '}
                  <span className="c-str">&quot;Android (XML)&quot;</span>
                  <span className="c-punct">,</span>
                  {'\n'}
                  {'    '}
                  <span className="c-str">&quot;Node.js &amp; MySQL&quot;</span>
                  <span className="c-punct">,</span>
                  {'\n'}
                  {'    '}
                  <span className="c-str">&quot;Groq LLM API&quot;</span>
                  {'\n'}
                  {'  '}
                  <span className="c-punct">]</span>
                  {'\n'}
                  <span className="c-punct">{'}'}</span>
                </code>
              </pre>
            ) : (
              <div className="focus-panel">
                <div className="focus-row focus-purple">
                  <span className="focus-icon" aria-hidden="true">
                    <Smartphone size={18} />
                  </span>
                  <div>
                    <strong>Android Development</strong>
                    <p>Java, XML layouts, Android Studio</p>
                  </div>
                </div>
                <div className="focus-row focus-blue">
                  <span className="focus-icon" aria-hidden="true">
                    <Code2 size={18} />
                  </span>
                  <div>
                    <strong>Full-Stack Web &amp; DB</strong>
                    <p>HTML, CSS, JavaScript, PHP, Node.js, MySQL</p>
                  </div>
                </div>
                <div className="focus-row focus-coral">
                  <span className="focus-icon" aria-hidden="true">
                    <Cpu size={18} />
                  </span>
                  <div>
                    <strong>AI &amp; REST API Integration</strong>
                    <p>Groq LLM API integration in practical modules</p>
                  </div>
                </div>
              </div>
            )}

            <div className="studio-footer">
              <span>Mount Carmel College, Bengaluru</span>
              <span className="studio-badge">SGPA 8.67</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

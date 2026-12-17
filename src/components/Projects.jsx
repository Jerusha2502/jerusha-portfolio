import { useState } from 'react';
import { CheckCircle2, Layers, ShieldAlert, Users } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { DonationConceptIllustration, OrbitConceptIllustration } from './ProjectIllustrations';
import './Projects.css';

const DETAIL_TABS = [
  { id: 'overview', label: 'Highlight' },
  { id: 'contributions', label: 'Contributions' },
  { id: 'stack', label: 'Tech Breakdown' },
];

function ProjectCard({ project }) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <article className={`card project-card theme-${project.theme}`}>
      <figure className="project-visual">
        {project.visualType === 'orbit' ? (
          <OrbitConceptIllustration />
        ) : (
          <DonationConceptIllustration />
        )}
        <figcaption className="visual-caption">{project.visualCaption}</figcaption>
      </figure>

      <div className="project-body">
        <div className="project-meta-row">
          <span className="project-team-badge">
            <Users size={13} aria-hidden="true" />
            {project.label}
          </span>
          <span className="project-category">{project.category}</span>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        <div className="project-interactive">
          <div
            className="project-tablist"
            role="tablist"
            aria-label={`${project.title} details`}
          >
            {DETAIL_TABS.map((tab) => {
              const tabId = `${project.id}-tab-${tab.id}`;
              const panelId = `${project.id}-panel-${tab.id}`;
              return (
                <button
                  key={tab.id}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  aria-controls={panelId}
                  className={`project-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            id={`${project.id}-panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`${project.id}-tab-${activeTab}`}
            className="project-tabpanel"
          >
            {activeTab === 'overview' && (
              <div className="project-highlight-box">
                <div className="highlight-heading">
                  {project.id === 'donation' ? (
                    <ShieldAlert size={16} aria-hidden="true" />
                  ) : (
                    <CheckCircle2 size={16} aria-hidden="true" />
                  )}
                  <span>{project.highlightLabel}</span>
                </div>
                <p className="highlight-text">{project.highlight}</p>
              </div>
            )}

            {activeTab === 'contributions' && (
              <ul className="contrib-list">
                {project.contributions.map((item) => (
                  <li key={item} className="contrib-item">
                    {item}
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'stack' && (
              <ul className="stack-notes">
                {project.stackNotes.map((note) => (
                  <li key={note.name} className="stack-note-item">
                    <Layers size={15} className="stack-note-icon" aria-hidden="true" />
                    <div>
                      <strong>{note.name}:</strong> {note.detail}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <ul className="project-tags" aria-label={`Technologies used in ${project.title}`}>
          {project.tech.map((tech) => (
            <li key={tech} className="tech-tag">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Projects() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="projects" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">Projects</span>
          <h2 className="section-title">Featured academic team projects</h2>
          <p className="section-subtitle">
            Explore the highlights, my specific contributions, and the technology stack behind each collaborative build.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

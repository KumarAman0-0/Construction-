import React, { useState, useEffect } from 'react';
import { MapPin, ArrowUpRight, X } from 'lucide-react';
import { PROJECTS_DATA, SERVICE_OPTIONS } from '../../data/mockData';
import type { Project, ProjectCategory, QuotePrefill } from '../../types';

interface ProjectsProps {
  onOpenQuoteModal: (prefill?: QuotePrefill) => void;
}

const CATEGORIES: { label: string; value: ProjectCategory }[] = [
  { label: 'All Projects', value: 'all' },
  { label: 'Commercial', value: 'commercial' },
  { label: 'Residential', value: 'residential' },
  { label: 'Industrial', value: 'industrial' },
  { label: 'Turnkey Fit-Outs', value: 'turnkey' },
];

export const Projects: React.FC<ProjectsProps> = ({ onOpenQuoteModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    document.body.classList.add('modal-open');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  const getMatchingServiceLabel = (category: Project['category']): string => {
    const match = SERVICE_OPTIONS.find((option) => option.id === category);
    return match?.label ?? SERVICE_OPTIONS[0].label;
  };

  return (
    <section className="section section-light" id="projects">
      <div className="container">
        <div className="section-header-split">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="section-label">Selected Portfolio</div>
            <h2 className="section-title">
              Completed <span>projects.</span>
            </h2>
            <p className="section-subtitle">
              A selection of commercial towers, residential developments, and industrial facilities
              delivered across major Indian cities.
            </p>
          </div>

          <button type="button" className="btn btn-primary" onClick={() => onOpenQuoteModal()}>
            <span>Start a Project Inquiry</span>
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="projects-filters" role="group" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => (
            <button
              key={category.value}
              type="button"
              className={`filter-btn ${selectedCategory === category.value ? 'active' : ''}`}
              aria-pressed={selectedCategory === category.value}
              onClick={() => setSelectedCategory(category.value)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              className="project-card"
              onClick={() => setActiveProject(project)}
            >
              <div className="project-card-media">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-card-image"
                  loading="lazy"
                />
                <span className="project-card-badge">{project.category}</span>
              </div>

              <div className="project-card-body">
                <div className="project-card-title-row">
                  <h4>{project.title}</h4>
                  <ArrowUpRight size={18} className="project-card-arrow" aria-hidden="true" />
                </div>

                <div className="project-card-meta">
                  <span>
                    <MapPin size={13} aria-hidden="true" />
                    {project.location}
                  </span>
                  <span>{project.area}</span>
                  <span className="project-card-value tabular-nums">{project.value}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="modal-panel modal-panel-lg" onClick={(e) => e.stopPropagation()}>
            <div className="modal-hero-img">
              <img src={activeProject.image} alt={activeProject.title} />
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
              <span className="modal-hero-badge">{activeProject.category}</span>
            </div>

            <div className="modal-body">
              <h3 id="project-modal-title">{activeProject.title}</h3>

              <div className="modal-specs-grid">
                <div>
                  <div className="modal-spec-label">Location</div>
                  <div className="modal-spec-val">{activeProject.location}</div>
                </div>
                <div>
                  <div className="modal-spec-label">Built-Up Area</div>
                  <div className="modal-spec-val tabular-nums">{activeProject.area}</div>
                </div>
                <div>
                  <div className="modal-spec-label">Completed</div>
                  <div className="modal-spec-val tabular-nums">
                    {activeProject.year}
                    {activeProject.storeys ? ` · ${activeProject.storeys}` : ''}
                  </div>
                </div>
                <div>
                  <div className="modal-spec-label">Contract Value</div>
                  <div className="modal-spec-val accent tabular-nums">{activeProject.value}</div>
                </div>
              </div>

              <p>{activeProject.description}</p>

              <div className="modal-tags">
                {activeProject.tags.map((tag) => (
                  <span key={tag} className="flat-chip">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setActiveProject(null)}
                >
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    const service = getMatchingServiceLabel(activeProject.category);
                    const summary = `Reference project: ${activeProject.title} (${activeProject.area}, ${activeProject.value})`;
                    setActiveProject(null);
                    onOpenQuoteModal({ service, summary });
                  }}
                >
                  <span>Request Similar Project Quote</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

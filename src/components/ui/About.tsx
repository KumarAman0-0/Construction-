import React from 'react';
import { ShieldCheck, Cpu, Clock, Leaf } from 'lucide-react';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Site Safety Discipline',
    desc: 'ISO 45001 certified programs with 34 lakh+ safe work-hours and daily trade safety briefings.',
  },
  {
    icon: Cpu,
    title: 'BIM Coordination',
    desc: 'LOD 400 digital modeling resolves structural and MEP clashes before field mobilization.',
  },
  {
    icon: Clock,
    title: 'Schedule Certainty',
    desc: 'Milestone-tracked delivery backed by transparent weekly progress reporting for owners.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Delivery',
    desc: 'IGBC-aligned material procurement, low-carbon concrete mixes, and waste diversion.',
  },
];

export const About: React.FC = () => {
  return (
    <section className="section section-light" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-media">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80"
              alt="Structural engineers reviewing plans on an active construction site"
              loading="lazy"
            />
            <div className="about-media-caption">
              <div>
                <div className="about-metric-num tabular-nums">
                  25<span>+</span>
                </div>
                <div className="about-metric-label">Years delivering complex builds</div>
              </div>
              <div>
                <div className="about-metric-num tabular-nums">
                  34L<span>+</span>
                </div>
                <div className="about-metric-label">Safe work-hours logged</div>
              </div>
            </div>
          </div>

          <div>
            <div className="section-label">About APEX</div>
            <h2 className="section-title">
              Disciplined engineering, <span>built to last.</span>
            </h2>

            <div className="about-body">
              <p>
                Founded in 2001 by structural engineers and senior project managers, APEX
                Constructions partners with commercial developers, institutions, and industrial
                operators across major Indian cities.
              </p>
              <p>
                From deep foundation engineering through envelope commissioning, every project is
                led by dedicated site teams focused on quality control, transparent cost tracking,
                and predictable handovers.
              </p>
            </div>

            <div className="about-pillars">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="about-pillar">
                    <div className="about-pillar-icon" aria-hidden="true">
                      <Icon size={18} />
                    </div>
                    <h4>{pillar.title}</h4>
                    <p>{pillar.desc}</p>
                  </div>
                );
              })}
            </div>

            <blockquote className="about-quote">
              <p>
                &ldquo;A 50-storey tower is only as dependable as the foundation beneath it. Good
                construction comes down to careful planning and honest execution.&rdquo;
              </p>
              <footer className="about-quote-author">
                <strong>Arvind Kulkarni, M.Tech (Struct.), FIE</strong> · Founder &amp; Managing Director
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

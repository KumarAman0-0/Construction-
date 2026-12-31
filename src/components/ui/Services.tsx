import React from 'react';
import {
  Building2,
  Home,
  Factory,
  Wrench,
  Compass,
  DraftingCompass,
  ArrowRight,
  Check,
} from 'lucide-react';
import { SERVICES_DATA } from '../../data/mockData';
import type { Service } from '../../types';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<Service['iconName'], React.ComponentType<{ size?: number }>> = {
  Building2,
  Home,
  Factory,
  Wrench,
  Compass,
  DraftingCompass,
};

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section className="section section-alt" id="services">
      <div className="container">
        <div className="section-header section-header-center">
          <div className="section-label">Capabilities</div>
          <h2 className="section-title">
            Built for every <span>sector and scale.</span>
          </h2>
          <p className="section-subtitle">
            Six core practices spanning ground-up high-rises, industrial logistics, interior
            build-outs, heavy civil work, and preconstruction BIM coordination.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES_DATA.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <article key={service.id} className="card service-card">
                <div className="service-card-top">
                  <div className="service-icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <span className="service-metric">{service.metrics}</span>
                </div>

                <h3>{service.title}</h3>
                <div className="service-tagline">{service.tagline}</div>
                <p className="service-desc">{service.description}</p>

                <ul className="service-features">
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <Check size={14} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="btn btn-secondary btn-block"
                  onClick={() => onSelectService(service.title)}
                >
                  <span>Request Scope &amp; Estimate</span>
                  <ArrowRight size={15} />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

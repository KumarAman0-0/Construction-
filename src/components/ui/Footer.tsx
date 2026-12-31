import React, { useState, useEffect } from 'react';
import { HardHat, ArrowRight, CheckCircle2, Mail, Phone, MapPin, X } from 'lucide-react';
import { SERVICES_DATA, SITE_CONFIG } from '../../data/mockData';

type PolicyKey = 'privacy' | 'terms' | 'safety';

const POLICY_CONTENT: Record<PolicyKey, { title: string; body: string }> = {
  privacy: {
    title: 'Privacy Policy',
    body: 'Contact and bid inquiry fields on this website are validated client-side for demonstration purposes. Do not submit confidential tender documents through this preview form; reach out directly via phone or email for secure document exchange.',
  },
  terms: {
    title: 'Terms of Engagement',
    body: 'All project budgets and durations shown in the online Cost & Timeline Estimator are preliminary benchmarks only. Binding schedules, pricing, and warranty terms are established solely through executed construction agreements.',
  },
  safety: {
    title: 'Health & Safety Policy',
    body: 'APEX maintains an ISO 45001 aligned safety program requiring site-specific hazard plans, daily toolbox briefings, certified crane riggers, and full PPE compliance across every active jobsite.',
  },
};

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  useEffect(() => {
    if (!activePolicy) return;
    document.body.classList.add('modal-open');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePolicy(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePolicy]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <div className="footer-logo-mark" aria-hidden="true">
                <HardHat size={19} />
              </div>
              <div className="footer-logo-text">
                {SITE_CONFIG.brandName} <span>{SITE_CONFIG.brandSuffix}</span>
              </div>
            </div>

            <p className="footer-desc">
              Commercial, residential, industrial, and heavy civil contractor delivering disciplined
              engineering and predictable schedules since {SITE_CONFIG.foundedYear}.
            </p>

            <div className="footer-direct-links">
              <a href={SITE_CONFIG.phoneHref} className="tabular-nums">
                <Phone size={14} aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a href={SITE_CONFIG.emailHref}>
                <Mail size={14} aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <a href={SITE_CONFIG.mapsUrl} target="_blank" rel="noopener noreferrer">
                <MapPin size={14} aria-hidden="true" />
                <span>{SITE_CONFIG.addressLine2}</span>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h5>Navigation</h5>
            <ul className="footer-links">
              <li><a href="#home">3D Overview</a></li>
              <li><a href="#about">About APEX</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#gallery">Site Gallery</a></li>
              <li><a href="#calculator">Cost Estimator</a></li>
              <li><a href="#testimonials">Client Feedback</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>Capabilities</h5>
            <ul className="footer-links">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <a href="#services">{service.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h5>Quarterly Cost Index</h5>
            <p className="footer-newsletter-desc">
              Receive periodic notes on steel pricing, concrete benchmarks, and commercial delivery
              trends.
            </p>
            <form onSubmit={handleSubscribe} className="footer-newsletter-form">
              <input
                type="email"
                placeholder="name@company.in"
                className="footer-newsletter-input"
                aria-label="Work email for quarterly cost index"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                required
              />
              <button
                type="submit"
                className="btn btn-primary"
                aria-label="Subscribe to newsletter"
              >
                <ArrowRight size={16} />
              </button>
            </form>
            {subscribed && (
              <div className="footer-newsletter-confirm" role="status">
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Subscribed for preview demo updates.</span>
              </div>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.fullName} All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <button
              type="button"
              className="footer-bottom-btn"
              onClick={() => setActivePolicy('privacy')}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              className="footer-bottom-btn"
              onClick={() => setActivePolicy('terms')}
            >
              Terms of Engagement
            </button>
            <button
              type="button"
              className="footer-bottom-btn"
              onClick={() => setActivePolicy('safety')}
            >
              Health &amp; Safety
            </button>
          </div>
        </div>
      </div>

      {activePolicy && (
        <div
          className="modal-backdrop"
          onClick={() => setActivePolicy(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 id="policy-modal-title">{POLICY_CONTENT[activePolicy].title}</h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setActivePolicy(null)}
                aria-label="Close policy dialog"
              >
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <p style={{ marginBottom: '1.5rem' }}>{POLICY_CONTENT[activePolicy].body}</p>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setActivePolicy(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

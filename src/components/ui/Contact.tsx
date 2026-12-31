import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, ExternalLink } from 'lucide-react';
import { BUDGET_OPTIONS, SERVICE_OPTIONS, SITE_CONFIG } from '../../data/mockData';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  projectType: SERVICE_OPTIONS[0].label,
  budget: BUDGET_OPTIONS[1] as string,
  location: '',
  message: '',
};

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setSubmitted(false);
  };

  return (
    <section className="section section-light" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div>
            <div className="section-label">Contact &amp; Tenders</div>
            <h2 className="section-title">
              Discuss your <span>next project.</span>
            </h2>
            <p>
              Share your scope, target schedule, or bid package. Our estimating and engineering
              leads review every inquiry directly.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-item-icon" aria-hidden="true">
                  <MapPin size={19} />
                </div>
                <div>
                  <div className="contact-item-label">Headquarters</div>
                  <div className="contact-item-value">
                    {SITE_CONFIG.addressLine1}
                    <br />
                    {SITE_CONFIG.addressLine2}
                  </div>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon" aria-hidden="true">
                  <Phone size={19} />
                </div>
                <div>
                  <div className="contact-item-label">Phone</div>
                  <div className="contact-item-value tabular-nums">
                    <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a>
                  </div>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon" aria-hidden="true">
                  <Mail size={19} />
                </div>
                <div>
                  <div className="contact-item-label">Bid &amp; RFQ Email</div>
                  <div className="contact-item-value">
                    <a href={SITE_CONFIG.emailHref}>{SITE_CONFIG.email}</a>
                  </div>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon" aria-hidden="true">
                  <Clock size={19} />
                </div>
                <div>
                  <div className="contact-item-label">Office Hours</div>
                  <div className="contact-item-value">
                    {SITE_CONFIG.officeHours} · {SITE_CONFIG.responseSla}
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-hq-card">
              <div>
                <div className="contact-hq-title">Gurugram Engineering Office</div>
                <div className="contact-hq-sub">Golf Course Road · Scheduled client visits</div>
              </div>
              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>Open in Maps</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="contact-form-wrapper">
            {submitted ? (
              <div className="form-success-state" role="status">
                <CheckCircle2 size={46} className="form-success-icon" aria-hidden="true" />
                <h3>Inquiry Recorded</h3>
                <p>
                  Thank you, <strong>{formData.name}</strong>. Your RFQ summary for{' '}
                  <strong>{formData.projectType}</strong> ({formData.budget}) is ready for review.
                  This preview site does not send live emails yet.
                </p>
                <button type="button" className="btn btn-secondary" onClick={handleReset}>
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div>
                  <h3 className="contact-form-title">Request Commercial Quote</h3>
                  <p className="contact-form-sub">
                    Provide high-level project details for preliminary contractor review.
                  </p>
                </div>

                <div className="form-row">
                  <div>
                    <label htmlFor="contact-name" className="form-label">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Rohan Verma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="form-label">
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="e.g. r.verma@company.in"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div>
                    <label htmlFor="contact-phone" className="form-label">
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="+91 98200 00100"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-service" className="form-label">
                      Service Category
                    </label>
                    <select
                      id="contact-service"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="form-input"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option.id} value={option.label}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div>
                    <label htmlFor="contact-budget" className="form-label">
                      Estimated Budget
                    </label>
                    <select
                      id="contact-budget"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="form-input"
                    >
                      {BUDGET_OPTIONS.map((budget) => (
                        <option key={budget} value={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-location" className="form-label">
                      Project Location
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      placeholder="e.g. Mumbai, Maharashtra"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="form-label">
                    Scope &amp; Notes
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Approximate area, target groundbreaking date, and key project requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="form-input"
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-lg btn-block">
                  <Send size={16} aria-hidden="true" />
                  <span>Submit Inquiry</span>
                </button>
                <div className="form-demo-note">
                  Preview mode: form submissions are validated locally and not transmitted.
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

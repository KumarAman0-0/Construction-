import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, HardHat, Send } from 'lucide-react';
import { SERVICE_OPTIONS } from '../../data/mockData';
import type { QuotePrefill } from '../../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefill?: QuotePrefill;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, prefill }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: SERVICE_OPTIONS[0].label,
    area: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  // Keep selected service, area, and reference summary in sync when opened from any section
  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setFormData((prev) => ({
      ...prev,
      service: prefill?.service ?? SERVICE_OPTIONS[0].label,
      area: prefill?.area ?? '',
      message: prefill?.summary ?? '',
    }));
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add('modal-open');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-brand">
            <div className="modal-brand-icon" aria-hidden="true">
              <HardHat size={19} />
            </div>
            <div>
              <h3 id="quote-modal-title">Request a Project Quote</h3>
              <p>Direct review with our estimating team</p>
            </div>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close quote modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {submitted ? (
            <div className="form-success-state" role="status">
              <CheckCircle2 size={46} className="form-success-icon" aria-hidden="true" />
              <h3>Quote Request Recorded</h3>
              <p>
                Thank you, <strong>{formData.name}</strong>. Your request for{' '}
                <strong>{formData.service}</strong> has been logged for{' '}
                <strong>{formData.email}</strong>. This preview site does not send live emails.
              </p>
              <button type="button" className="btn btn-primary" onClick={onClose}>
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              {prefill?.summary && (
                <div className="prefill-banner">{prefill.summary}</div>
              )}

              <div className="form-row">
                <div>
                  <label htmlFor="quote-name" className="form-label">
                    Full Name *
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    placeholder="e.g. Neha Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label htmlFor="quote-phone" className="form-label">
                    Phone Number *
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    placeholder="+91 98200 00100"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="quote-email" className="form-label">
                  Work Email *
                </label>
                <input
                  id="quote-email"
                  type="email"
                  required
                  placeholder="e.g. n.sharma@company.in"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-row">
                <div>
                  <label htmlFor="quote-service" className="form-label">
                    Service Category
                  </label>
                  <select
                    id="quote-service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="form-input"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option.id} value={option.label}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="quote-area" className="form-label">
                    Approx. Area
                  </label>
                  <input
                    id="quote-area"
                    type="text"
                    placeholder="e.g. 45,000 sq. ft."
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="quote-message" className="form-label">
                  Project Details
                </label>
                <textarea
                  id="quote-message"
                  rows={3}
                  placeholder="Site location, target timeline, or structural scope..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="form-input"
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-block">
                <Send size={15} aria-hidden="true" />
                <span>Submit Quote Request</span>
              </button>
              <div className="form-demo-note">
                Preview mode: submissions are validated locally and not sent to a server.
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

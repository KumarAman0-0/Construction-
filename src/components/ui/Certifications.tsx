import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/mockData';

// Repeat inside each half so ultrawide displays stay seamlessly filled
const ROAD_ITEMS = [...CERTIFICATIONS, ...CERTIFICATIONS];

export const Certifications: React.FC = () => {
  return (
    <section className="certs-strip highway-strip" aria-label="Certifications and accreditations">
      {/* Top steel guardrail & black-and-white painted concrete kerb */}
      <div className="highway-rail highway-rail-top" aria-hidden="true" />
      <div className="highway-kerb highway-kerb-top" aria-hidden="true" />

      {/* Realistic tarmac road surface layers */}
      <div className="highway-surface" aria-hidden="true">
        <div className="highway-wear highway-wear-upper" />
        <div className="highway-wear highway-wear-lower" />
        <div className="highway-rumble highway-rumble-top" />
        <div className="highway-rumble highway-rumble-bottom" />
        <div className="highway-edge-line highway-edge-top" />
        <div className="highway-edge-line highway-edge-bottom" />
        <div className="highway-center-group">
          <div className="highway-lane-line" />
          <div className="highway-studs" />
        </div>
        <div className="highway-grain" />
      </div>

      {/* Highway signboard plaques gliding along the road */}
      <div className="highway-viewport">
        <div className="highway-track">
          <div className="highway-group">
            {ROAD_ITEMS.map((cert, idx) => (
              <div
                key={`primary-${cert.name}-${idx}`}
                className="cert-item highway-sign"
                aria-hidden={idx >= CERTIFICATIONS.length ? true : undefined}
              >
                <span className="sign-rivet sign-rivet-tl" aria-hidden="true" />
                <span className="sign-rivet sign-rivet-tr" aria-hidden="true" />
                <span className="sign-rivet sign-rivet-bl" aria-hidden="true" />
                <span className="sign-rivet sign-rivet-br" aria-hidden="true" />
                <div className="cert-icon" aria-hidden="true">
                  <ShieldCheck size={17} />
                </div>
                <div>
                  <div className="cert-name">{cert.name}</div>
                  <div className="cert-label">{cert.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="highway-group" aria-hidden="true">
            {ROAD_ITEMS.map((cert, idx) => (
              <div key={`clone-${cert.name}-${idx}`} className="cert-item highway-sign">
                <span className="sign-rivet sign-rivet-tl" />
                <span className="sign-rivet sign-rivet-tr" />
                <span className="sign-rivet sign-rivet-bl" />
                <span className="sign-rivet sign-rivet-br" />
                <div className="cert-icon">
                  <ShieldCheck size={17} />
                </div>
                <div>
                  <div className="cert-name">{cert.name}</div>
                  <div className="cert-label">{cert.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom kerb & shoulder */}
      <div className="highway-kerb highway-kerb-bottom" aria-hidden="true" />
      <div className="highway-rail highway-rail-bottom" aria-hidden="true" />
    </section>
  );
};

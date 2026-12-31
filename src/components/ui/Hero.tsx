import React, { useState } from 'react';
import { ArrowRight, RotateCcw, Move } from 'lucide-react';
import { Scene } from '../3d/Scene';

interface HeroProps {
  progress: number;
  stage: number;
  cameraResetSignal: number;
  onSelectStage: (stage: number) => void;
  onOpenQuoteModal: () => void;
}

const STAGES = [
  { id: 1, name: 'Foundation', desc: 'Footings & rebar cage' },
  { id: 2, name: 'Steel Frame', desc: 'Columns, core & crane' },
  { id: 3, name: 'Floor Slabs', desc: 'Ascending concrete decks' },
  { id: 4, name: 'Curtain Wall', desc: 'Glazing & mullions' },
  { id: 5, name: 'Crown & Spire', desc: 'Terrace & final finish' },
];

export const Hero: React.FC<HeroProps> = ({
  progress,
  stage,
  cameraResetSignal,
  onSelectStage,
  onOpenQuoteModal,
}) => {
  const [localResetCount, setLocalResetCount] = useState(0);
  const currentStage = STAGES.find((s) => s.id === stage) ?? STAGES[0];
  const completionPct = Math.round(Math.min(1, Math.max(0, progress)) * 100);

  return (
    <section className="hero-sticky" aria-label="APEX Constructions overview and 3D assembly">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Crisp Editorial Copy */}
          <div className="hero-copy">
            <div className="hero-eyebrow">General Contracting &amp; Structural Engineering</div>

            <h1 className="hero-title">
              Engineering icons, <span>built to endure.</span>
            </h1>

            <p className="hero-subtitle">
              Full-scope delivery for commercial high-rises, residential towers, and logistics
              facilities. Scroll or select a phase to inspect our five-stage build sequence.
            </p>

            <div className="hero-actions">
              <button type="button" className="btn btn-primary btn-lg" onClick={onOpenQuoteModal}>
                <span>Get a Quote</span>
                <ArrowRight size={17} />
              </button>
              <a href="#projects" className="btn btn-secondary btn-lg">
                <span>View Projects</span>
              </a>
            </div>

            <div className="hero-stage-summary">
              <div>
                <div className="hero-meta-label">Active Phase</div>
                <div className="hero-meta-value">
                  0{currentStage.id} · {currentStage.name}
                </div>
              </div>
              <div>
                <div className="hero-meta-label">Build Progress</div>
                <div className="hero-meta-value tabular-nums">{completionPct}% — {currentStage.desc}</div>
              </div>
            </div>
          </div>

          {/* Right Column: Unobstructed Interactive 3D Viewport */}
          <div className="hero-stage-viewport">
            <div className="hero-viewport-top">
              <div className="hero-viewport-hint">
                <Move size={13} />
                <span>Drag to orbit · Scroll to assemble</span>
              </div>
              <button
                type="button"
                className="hero-reset-btn"
                onClick={() => setLocalResetCount((c) => c + 1)}
              >
                <RotateCcw size={12} />
                <span>Reset view</span>
              </button>
            </div>

            <div className="hero-canvas-wrap">
              <Scene
                progress={progress}
                stage={stage}
                resetSignal={cameraResetSignal + localResetCount}
              />
            </div>

            <div className="phase-hud" role="tablist" aria-label="Construction phases">
              {STAGES.map((s) => {
                const isActive = stage === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`phase-btn ${isActive ? 'active' : ''}`}
                    onClick={() => onSelectStage(s.id)}
                  >
                    <span className="phase-btn-num">0{s.id}</span>
                    <span className="phase-btn-name">{s.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

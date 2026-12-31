import React, { useState } from 'react';
import { MoveHorizontal, SplitSquareHorizontal } from 'lucide-react';
import { BEFORE_AFTER_DATA, GALLERY_ITEMS } from '../../data/mockData';

export const Gallery: React.FC = () => {
  const [sliderPos, setSliderPos] = useState<number>(50);

  return (
    <section className="section section-alt" id="gallery">
      <div className="container">
        <div className="section-header section-header-center">
          <div className="section-label">Field Progress</div>
          <h2 className="section-title">
            Construction progress &amp; <span>site gallery.</span>
          </h2>
          <p className="section-subtitle">
            Inspect active structural framing, envelope detailing, and site quality reviews across
            our ongoing and completed builds.
          </p>
        </div>

        <div className="comparison-card">
          <div className="comparison-head">
            <div className="comparison-title">
              <SplitSquareHorizontal size={18} aria-hidden="true" />
              <span>Phase Comparison: Early Site Work vs. Completed Tower</span>
            </div>
            <div className="comparison-hint">Drag handle or use arrow keys to compare</div>
          </div>

          <div className="comparison-stage">
            {/* After layer (base full-bleed image) */}
            <div className="comparison-layer">
              <img src={BEFORE_AFTER_DATA.after.img} alt={BEFORE_AFTER_DATA.after.alt} />
              <span className="comparison-tag right">{BEFORE_AFTER_DATA.after.label}</span>
            </div>

            {/* Before layer (identically sized, clipped via clip-path so edges always align) */}
            <div
              className="comparison-layer"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img src={BEFORE_AFTER_DATA.before.img} alt={BEFORE_AFTER_DATA.before.alt} />
              <span className="comparison-tag left">{BEFORE_AFTER_DATA.before.label}</span>
            </div>

            <div className="comparison-divider" style={{ left: `${sliderPos}%` }}>
              <div className="comparison-handle" aria-hidden="true">
                <MoveHorizontal size={18} />
              </div>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="comparison-range"
              aria-label="Compare early construction phase and completed commercial tower"
            />
          </div>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              className={`gallery-item ${item.featured ? 'featured' : ''}`}
            >
              <img src={item.img} alt={item.alt} loading="lazy" />
              <figcaption className="gallery-item-label">
                <div className="gallery-item-tag">{item.tag}</div>
                <div className="gallery-item-title">{item.title}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

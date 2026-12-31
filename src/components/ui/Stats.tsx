import React, { useEffect, useState, useRef } from 'react';
import { STATS_DATA } from '../../data/mockData';

export const Stats: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasTriggered, setHasTriggered] = useState(false);
  const [displayValues, setDisplayValues] = useState<number[]>(() =>
    STATS_DATA.map(() => 0)
  );

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasTriggered) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValues(STATS_DATA.map((item) => item.number));
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);

      setDisplayValues(STATS_DATA.map((item) => item.number * eased));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasTriggered]);

  return (
    <section className="stats-section" ref={sectionRef} aria-label="Company track record">
      <div className="container">
        <div className="stats-grid">
          {STATS_DATA.map((item, idx) => {
            const raw = displayValues[idx] ?? 0;
            const formatted = item.decimals
              ? raw.toFixed(item.decimals)
              : Math.round(raw).toLocaleString();

            return (
              <div key={item.label} className="stat-item">
                <div className="stat-number tabular-nums">
                  {formatted}
                  <span className="stat-suffix">{item.suffix}</span>
                </div>
                <div className="stat-title">{item.label}</div>
                <div className="stat-sublabel">{item.sublabel}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

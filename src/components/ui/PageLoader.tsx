import React, { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../../data/mockData';

interface PageLoaderProps {
  onComplete: () => void;
}

const MIN_DURATION_MS = 1550;
const MAX_WAIT_MS = 2400;
const SETTLE_HOLD_MS = 180;
const EXIT_DURATION_MS = 420;

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState<number>(0);
  const [isSettled, setIsSettled] = useState<boolean>(false);
  const [isExiting, setIsExiting] = useState<boolean>(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let active = true;
    let rafId = 0;
    let holdTimer = 0;
    let exitTimer = 0;
    let pageReady = false;
    let exitStarted = false;

    const unlockScroll = () => {
      document.body.classList.remove('modal-open');
    };

    document.body.classList.add('modal-open');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setProgress(1);
      setIsSettled(true);
      holdTimer = window.setTimeout(() => {
        if (!active) return;
        setIsExiting(true);
        unlockScroll();
        exitTimer = window.setTimeout(() => {
          if (active) onCompleteRef.current();
        }, 280);
      }, 200);

      return () => {
        active = false;
        window.clearTimeout(holdTimer);
        window.clearTimeout(exitTimer);
        unlockScroll();
      };
    }

    const markReadyCheck = () => {
      let loadDone = document.readyState === 'complete';
      let fontsDone = !('fonts' in document);

      const updateReady = () => {
        if (loadDone && fontsDone) {
          pageReady = true;
        }
      };

      const onWindowLoad = () => {
        loadDone = true;
        updateReady();
      };

      if (!loadDone) {
        window.addEventListener('load', onWindowLoad, { once: true });
      }

      if (!fontsDone) {
        document.fonts.ready
          .then(() => {
            fontsDone = true;
            updateReady();
          })
          .catch(() => {
            fontsDone = true;
            updateReady();
          });
      }

      updateReady();
      return () => window.removeEventListener('load', onWindowLoad);
    };

    const cleanupReady = markReadyCheck();
    const startTime = performance.now();

    const triggerExit = () => {
      if (exitStarted || !active) return;
      exitStarted = true;
      setProgress(1);
      setIsSettled(true);
      holdTimer = window.setTimeout(() => {
        if (!active) return;
        setIsExiting(true);
        unlockScroll();
        exitTimer = window.setTimeout(() => {
          if (active) onCompleteRef.current();
        }, EXIT_DURATION_MS);
      }, SETTLE_HOLD_MS);
    };

    const tick = (now: number) => {
      if (!active || exitStarted) return;
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / MIN_DURATION_MS);
      const eased = 1 - Math.pow(1 - ratio, 2.2);

      if ((pageReady && elapsed >= MIN_DURATION_MS) || elapsed >= MAX_WAIT_MS) {
        triggerExit();
        return;
      }

      // Hold gently below 94% if slow external assets are still settling before the safety cap
      const displayValue = pageReady ? eased : Math.min(0.94, eased);
      setProgress(displayValue);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitTimer);
      cleanupReady();
      unlockScroll();
    };
  }, []);

  // Outline completes during first 38%; fill rises smoothly from 10% -> 100%
  const outlineRatio = Math.min(1, progress / 0.38);
  const strokeOffset = Math.max(0, 100 - outlineRatio * 100);
  const fillRatio = Math.min(1, Math.max(0, (progress - 0.1) / 0.9));
  const fillTranslateY = (1 - fillRatio) * 60;
  const wordmarkOpacity = Math.min(1, Math.max(0, (progress - 0.25) / 0.5));
  const wordmarkY = (1 - wordmarkOpacity) * 10;

  return (
    <div
      className={`page-loader ${isExiting ? 'exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading APEX Constructions"
    >
      <div className="page-loader-inner">
        <div className={`page-loader-hat ${isSettled ? 'settled' : ''}`}>
          <svg
            width="112"
            height="86"
            viewBox="0 0 112 86"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <clipPath id="apexHardhatClip">
                <path d="M47 16 C47 12.5 65 12.5 65 16 L66 19 C81 22 92 36 92 55 H94 C97.5 55 99.5 56.5 99.5 59 C99.5 66 87 74 56 74 C25 74 12.5 66 12.5 59 C12.5 56.5 14.5 55 18 55 H20 C20 36 31 22 46 19 Z" />
              </clipPath>
            </defs>

            {/* Terracotta rising fill */}
            <g clipPath="url(#apexHardhatClip)">
              <rect
                x="10"
                y="12"
                width="92"
                height="64"
                fill="var(--accent)"
                style={{
                  transform: `translateY(${fillTranslateY.toFixed(2)}px)`,
                }}
              />
              {/* Subtle vertical sheen along center crown rib */}
              <rect
                x="49"
                y="12"
                width="14"
                height="64"
                fill="#EA580C"
                opacity="0.4"
                style={{
                  transform: `translateY(${fillTranslateY.toFixed(2)}px)`,
                }}
              />
            </g>

            {/* Helmet dome & center ridge outline */}
            <path
              d="M20 55 C20 35 32 21 47 18 L47 16 C47 12.5 65 12.5 65 16 L65 18 C80 21 92 35 92 55"
              stroke="var(--bg-band-dark)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={strokeOffset}
            />
            {/* Structural ribs */}
            <path
              d="M47 18 L44 54 M65 18 L68 54"
              stroke="var(--bg-band-dark)"
              strokeWidth="2.4"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={strokeOffset}
            />
            <path
              d="M32 30 C29 38 28 46 28 54 M80 30 C83 38 84 46 84 54"
              stroke="var(--bg-band-dark)"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.82"
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={strokeOffset}
            />
            {/* Side brim tabs */}
            <rect
              x="25"
              y="50"
              width="11"
              height="9"
              rx="2"
              fill="none"
              stroke="var(--bg-band-dark)"
              strokeWidth="2.6"
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={strokeOffset}
            />
            <rect
              x="76"
              y="50"
              width="11"
              height="9"
              rx="2"
              fill="none"
              stroke="var(--bg-band-dark)"
              strokeWidth="2.6"
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={strokeOffset}
            />
            {/* Rounded lower brim */}
            <path
              d="M12.5 59 C12.5 56.5 14.5 55 18 55 H94 C97.5 55 99.5 56.5 99.5 59 C99.5 66 87 74 56 74 C25 74 12.5 66 12.5 59 Z"
              stroke="var(--bg-band-dark)"
              strokeWidth="3.2"
              strokeLinejoin="round"
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={strokeOffset}
            />
          </svg>
        </div>

        <div
          className="page-loader-copy"
          style={{
            opacity: wordmarkOpacity,
            transform: `translateY(${wordmarkY.toFixed(2)}px)`,
          }}
        >
          <div className="page-loader-brand">
            {SITE_CONFIG.brandName} <span>{SITE_CONFIG.brandSuffix}</span>
          </div>
        </div>

        <div className="page-loader-track" aria-hidden="true">
          <div
            className="page-loader-bar"
            style={{ transform: `scaleX(${progress.toFixed(4)})` }}
          />
        </div>
      </div>
    </div>
  );
};

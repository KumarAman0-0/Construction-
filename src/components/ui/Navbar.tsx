import React, { useState, useEffect } from 'react';
import { HardHat, Menu, X, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../../data/mockData';

interface NavbarProps {
  onOpenQuoteModal: () => void;
}

const NAV_LINKS = [
  { id: 'about', name: 'About', href: '#about' },
  { id: 'services', name: 'Services', href: '#services' },
  { id: 'projects', name: 'Projects', href: '#projects' },
  { id: 'calculator', name: 'Estimator', href: '#calculator' },
  { id: 'contact', name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    document.body.classList.add('modal-open');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="#home" className="navbar-logo" aria-label="APEX Constructions Home">
            <div className="navbar-logo-mark">
              <HardHat size={20} strokeWidth={2.2} />
            </div>
            <div className="navbar-logo-text">
              {SITE_CONFIG.brandName} <span>{SITE_CONFIG.brandSuffix}</span>
            </div>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="navbar-links">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={activeSection === link.id ? 'active' : undefined}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar-cta">
            <button
              type="button"
              className="btn btn-primary navbar-quote-desktop"
              onClick={onOpenQuoteModal}
            >
              <span>Get a Quote</span>
              <ArrowRight size={15} />
            </button>
            <button
              type="button"
              className="navbar-mobile-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setMobileMenuOpen(false)}
        />
        <div className="mobile-drawer-panel" role="dialog" aria-label="Mobile navigation">
          <div className="mobile-drawer-header">
            <div className="navbar-logo-text">
              {SITE_CONFIG.brandName} <span>{SITE_CONFIG.brandSuffix}</span>
            </div>
            <button
              type="button"
              className="mobile-drawer-close"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              <X size={18} />
            </button>
          </div>

          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`mobile-drawer-link ${activeSection === link.id ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}

          <div className="mobile-drawer-footer">
            <button
              type="button"
              className="btn btn-primary btn-block"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
            >
              <span>Get a Quote</span>
              <ArrowRight size={15} />
            </button>
            <div className="mobile-drawer-meta">{SITE_CONFIG.phoneDisplay}</div>
          </div>
        </div>
      </div>
    </>
  );
};

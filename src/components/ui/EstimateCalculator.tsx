import React, { useState } from 'react';
import {
  Building2,
  Home,
  Factory,
  Wrench,
  Calculator,
  Clock,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { SERVICE_OPTIONS, SITE_CONFIG } from '../../data/mockData';
import type { QuotePrefill } from '../../types';

interface EstimateCalculatorProps {
  onRequestProposal: (prefill: QuotePrefill) => void;
}

type CalcProjectType = 'commercial' | 'residential' | 'industrial' | 'turnkey';
type FinishGrade = 'standard' | 'premium' | 'luxury';

const PROJECT_TYPES: {
  id: CalcProjectType;
  label: string;
  sub: string;
  icon: React.ComponentType<{ size?: number }>;
}[] = [
  { id: 'commercial', label: 'Commercial Tower', sub: 'Offices, retail centers, HQs', icon: Building2 },
  { id: 'residential', label: 'Luxury Residential', sub: 'High-rise condos & estates', icon: Home },
  { id: 'industrial', label: 'Industrial PEB Hub', sub: 'Warehouses & manufacturing', icon: Factory },
  { id: 'turnkey', label: 'Fit-Out & Renovation', sub: 'Interiors & structural retrofits', icon: Wrench },
];

const FINISH_GRADES: { id: FinishGrade; name: string; desc: string }[] = [
  { id: 'standard', name: 'Standard', desc: 'NBC-compliant core specs' },
  { id: 'premium', name: 'Premium', desc: 'Curtain wall & Grade-A MEP' },
  { id: 'luxury', name: 'Bespoke', desc: 'Custom facade & IGBC Gold' },
];

// Indicative Indian construction benchmarks (₹ per sq. ft.)
const RATES: Record<
  CalcProjectType,
  Record<FinishGrade, number> & { monthsPer10k: number }
> = {
  commercial: { standard: 2400, premium: 3400, luxury: 4800, monthsPer10k: 1.5 },
  residential: { standard: 2100, premium: 3100, luxury: 4500, monthsPer10k: 1.4 },
  industrial: { standard: 1500, premium: 2100, luxury: 2900, monthsPer10k: 1.0 },
  turnkey: { standard: 1200, premium: 1900, luxury: 2900, monthsPer10k: 0.8 },
};

export const EstimateCalculator: React.FC<EstimateCalculatorProps> = ({ onRequestProposal }) => {
  const [projectType, setProjectType] = useState<CalcProjectType>('commercial');
  const [areaSqFt, setAreaSqFt] = useState<number>(35000);
  const [finishGrade, setFinishGrade] = useState<FinishGrade>('premium');

  const currentRate = RATES[projectType][finishGrade];
  const baseCost = areaSqFt * currentRate;
  const minCost = Math.round(baseCost * 0.92);
  const maxCost = Math.round(baseCost * 1.08);
  const estimatedMonths = Math.max(
    6,
    Math.round((areaSqFt / 10000) * RATES[projectType].monthsPer10k + 4)
  );

  const formatCurrency = (val: number) => {
    const sym = SITE_CONFIG.currencySymbol;
    if (val >= 10_000_000) {
      return `${sym}${(val / 10_000_000).toFixed(2)} Cr`;
    }
    return `${sym}${(val / 100_000).toFixed(1)} L`;
  };

  const selectedTypeObj = PROJECT_TYPES.find((p) => p.id === projectType) ?? PROJECT_TYPES[0];
  const selectedGradeObj = FINISH_GRADES.find((g) => g.id === finishGrade) ?? FINISH_GRADES[1];
  const matchedServiceLabel =
    SERVICE_OPTIONS.find((s) => s.id === projectType)?.label ?? SERVICE_OPTIONS[0].label;

  const handleRequestFormalProposal = () => {
    onRequestProposal({
      service: matchedServiceLabel,
      area: `${areaSqFt.toLocaleString('en-IN')} sq. ft.`,
      summary: `Preliminary estimate: ${formatCurrency(minCost)} – ${formatCurrency(
        maxCost
      )} (${selectedGradeObj.name} finish, ~${estimatedMonths}–${estimatedMonths + 3} months).`,
    });
  };

  return (
    <section className="section section-light" id="calculator">
      <div className="container">
        <div className="section-header section-header-center">
          <div className="section-label">Preliminary Planning</div>
          <h2 className="section-title">
            Cost &amp; timeline <span>estimator.</span>
          </h2>
          <p className="section-subtitle">
            Generate a preliminary budget range in INR and duration based on current Indian
            commercial benchmarks before requesting a formal BOQ bid.
          </p>
        </div>

        <div className="calc-wrapper">
          <div className="calc-form">
            <div className="calc-field-group">
              <h4>1. Project classification</h4>
              <div className="calc-options">
                {PROJECT_TYPES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`calc-option ${projectType === item.id ? 'selected' : ''}`}
                      aria-pressed={projectType === item.id}
                      onClick={() => setProjectType(item.id)}
                    >
                      <span className="calc-option-icon" aria-hidden="true">
                        <Icon size={17} />
                      </span>
                      <span className="opt-label">{item.label}</span>
                      <span className="opt-sub">{item.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="calc-field-group">
              <div className="calc-slider-head">
                <h4>2. Total built-up area</h4>
                <div className="calc-slider-value tabular-nums">
                  {areaSqFt.toLocaleString('en-IN')} sq. ft.
                </div>
              </div>
              <input
                type="range"
                min={2500}
                max={150000}
                step={2500}
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(Number(e.target.value))}
                className="calc-range"
                aria-label="Total built-up area in square feet"
              />
              <div className="calc-slider-labels tabular-nums">
                <span>2,500 sq. ft.</span>
                <span>75,000 sq. ft.</span>
                <span>1,50,000+ sq. ft.</span>
              </div>
            </div>

            <div className="calc-field-group">
              <h4>3. Finish specification</h4>
              <div className="calc-grade-grid">
                {FINISH_GRADES.map((grade) => (
                  <button
                    key={grade.id}
                    type="button"
                    className={`calc-option ${finishGrade === grade.id ? 'selected' : ''}`}
                    aria-pressed={finishGrade === grade.id}
                    onClick={() => setFinishGrade(grade.id)}
                  >
                    <span className="opt-label">{grade.name}</span>
                    <span className="opt-sub">{grade.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="calc-estimate-panel" aria-live="polite">
            <div className="calc-summary-eyebrow">
              <Calculator size={15} aria-hidden="true" />
              <span>Preliminary Estimate</span>
            </div>

            <div className="calc-summary-label">Projected Construction Budget</div>
            <div className="calc-estimate-range tabular-nums">
              {formatCurrency(minCost)} – {formatCurrency(maxCost)}
            </div>

            <div className="calc-metrics-grid">
              <div>
                <div className="calc-metric-title">
                  <Clock size={13} aria-hidden="true" />
                  <span>Schedule</span>
                </div>
                <div className="calc-metric-val tabular-nums">
                  {estimatedMonths} – {estimatedMonths + 3} mo
                </div>
              </div>
              <div>
                <div className="calc-metric-title">
                  <ShieldCheck size={13} aria-hidden="true" />
                  <span>Unit Rate</span>
                </div>
                <div className="calc-metric-val accent tabular-nums">
                  ~{SITE_CONFIG.currencySymbol}
                  {currentRate.toLocaleString('en-IN')}/sq. ft.
                </div>
              </div>
            </div>

            <div className="calc-selected-list">
              <div className="calc-selected-row">
                <span>Classification</span>
                <strong>{selectedTypeObj.label}</strong>
              </div>
              <div className="calc-selected-row">
                <span>Built-Up Area</span>
                <strong className="tabular-nums">{areaSqFt.toLocaleString('en-IN')} sq. ft.</strong>
              </div>
              <div className="calc-selected-row">
                <span>Specification</span>
                <strong>{selectedGradeObj.name}</strong>
              </div>
            </div>

            <p className="calc-estimate-note">
              Indicative INR estimate covering RCC/steel structure, building envelope, and base MEP
              (excl. land, statutory approvals &amp; GST). Final BOQ depends on soil testing and
              architectural drawings.
            </p>

            <button
              type="button"
              className="btn btn-primary btn-lg btn-block"
              onClick={handleRequestFormalProposal}
            >
              <FileText size={16} aria-hidden="true" />
              <span>Request Formal Proposal</span>
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
};

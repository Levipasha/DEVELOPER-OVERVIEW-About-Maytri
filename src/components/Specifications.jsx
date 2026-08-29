import React, { useState } from 'react';
import {
  ChevronDown, Building, Paintbrush, Layers, DoorOpen,
  Utensils, Bath, Sun, Shield, Zap, Wifi, ArrowUpDown, FileText, ArrowUpRight
} from 'lucide-react';

export default function Specifications({ onOpenEnquiry }) {
  const [openIndex, setOpenIndex] = useState(0);

  const specCategories = [
    { name: 'Structure', icon: Building },
    { name: 'Wall and Surface Finishes', icon: Layers },
    { name: 'Painting', icon: Paintbrush },
    { name: 'Facade', icon: Building },
    { name: 'Flooring', icon: Layers },
    { name: 'Doors & Windows', icon: DoorOpen },
    { name: 'Kitchen', icon: Utensils },
    { name: 'Bathrooms & Powder Room', icon: Bath },
    { name: 'Terrace', icon: Sun },
    { name: 'Water Proofing', icon: Shield },
    { name: 'Electrical', icon: Zap },
    { name: 'Telecom / Cable / Internet', icon: Wifi },
    { name: 'Security', icon: Shield },
    { name: 'Back-up for Power', icon: Zap },
    { name: 'Lift', icon: ArrowUpDown }
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="specifications" className="section-wrapper specs-section" aria-label="Villa Technical Specifications">
      <div className="section-container">
        <div className="section-header text-center">
          <span className="eyebrow-tag">BUILD QUALITY &amp; FINISHES</span>
          <h2 className="section-title">
            Specifications
          </h2>
          <p className="section-subtitle">
            Engineered with high standards of craftsmanship and superior structural durability across every villa.
          </p>
        </div>

        {/* Specifications Accordion Grid */}
        <div className="specs-accordion-container">
          <div className="specs-grid">
            {specCategories.map((spec, idx) => {
              const IconComponent = spec.icon;
              const isOpen = openIndex === idx;

              return (
                <div
                  key={idx}
                  className={`spec-accordion-item ${isOpen ? 'spec-accordion-item--open' : ''}`}
                >
                  <button
                    className="spec-accordion-header"
                    onClick={() => toggleAccordion(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`spec-content-${idx}`}
                  >
                    <div className="spec-header-left">
                      <div className="spec-icon-box">
                        <IconComponent size={18} strokeWidth={1.8} />
                      </div>
                      <h3 className="spec-category-title">{spec.name}</h3>
                    </div>
                    <div className={`spec-chevron ${isOpen ? 'spec-chevron--rotated' : ''}`}>
                      <ChevronDown size={18} />
                    </div>
                  </button>

                  <div
                    id={`spec-content-${idx}`}
                    className="spec-accordion-body"
                    hidden={!isOpen}
                  >
                    <div className="spec-content-inner">
                      <p className="spec-text">
                        Detailed specification information available on request.
                      </p>
                      <button
                        className="spec-enquire-link"
                        onClick={onOpenEnquiry}
                      >
                        <span>Request {spec.name} Details</span>
                        <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Specification CTA Card */}
          <div className="specs-cta-banner">
            <div className="specs-cta-text">
              <FileText size={28} className="text-cyan" />
              <div>
                <h4 className="specs-cta-title">Looking for the Complete Specification Sheet?</h4>
                <p className="specs-cta-sub">
                  Request the full technical datasheet directly from the Maytri Group sales engineering desk.
                </p>
              </div>
            </div>
            <button
              className="btn-primary"
              onClick={onOpenEnquiry}
              aria-label="Request Complete Specification Sheet"
            >
              <span>Get Full Specifications</span>
              <ArrowUpRight size={15} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

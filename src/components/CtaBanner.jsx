import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="cta-banner-section">
      <div className="cta-banner">
        {/* Background image */}
        <img
          src="/cta-bg.jpg"
          alt="Abstract 3D landscape"
          className="cta-banner__bg"
        />
        {/* Dark navy overlay */}
        <div className="cta-banner__overlay" />

        {/* Center content */}
        <div className="cta-banner__content">
          <h2 className="cta-banner__heading">
            Melt rigid assets into{'\n'}fluid yield.
          </h2>

          <div className="cta-banner__buttons">
            <button className="cta-btn cta-btn--primary">
              <span>Launch App</span>
              <div className="cta-btn__arrow">
                <ArrowUpRight size={14} strokeWidth={2.5} />
              </div>
            </button>

            <button className="cta-btn cta-btn--secondary">
              <span>Read Docs</span>
              <ArrowUpRight size={14} strokeWidth={2} className="cta-btn__inline-arrow" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

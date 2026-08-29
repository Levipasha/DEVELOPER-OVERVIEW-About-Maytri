import React from 'react';
import { ArrowUpRight, Download, ShieldCheck, Trees, Sparkles, Home, Users } from 'lucide-react';

export default function Hero({ onOpenEnquiry, onOpenBrochure }) {
  const highlights = [
    {
      icon: Trees,
      title: '4.5 Acres',
      subtitle: 'Dedicated Green Park'
    },
    {
      icon: Home,
      title: 'Spacious Villas',
      subtitle: 'Picturesque Pathways'
    },
    {
      icon: Sparkles,
      title: 'Rich Finishes',
      subtitle: 'Premium Living'
    },
    {
      icon: Users,
      title: 'All Age Groups',
      subtitle: 'Inclusive Villa Spaces'
    }
  ];

  return (
    <section id="home" className="hero-section" aria-label="Maytri Ambhuja Hero">
      {/* Background Visual Layer */}
      <div className="hero-media-wrapper">
        <video
          className="hero-media-bg"
          src="/hero-bg.mp4"
          poster="/images/Gallery/Club New update.webp"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="hero-media-overlay" />
      </div>

      {/* Hero Content Container */}
      <div className="hero-container">
        <div className="hero-content">
          {/* Top Developer Badge */}
          <div className="hero-eyebrow">
            <span className="eyebrow-pill">MAYTRI GROUP</span>
            <span className="eyebrow-rera">
              <ShieldCheck size={14} className="eyebrow-rera-icon" />
              RERA NO: P02400007647
            </span>
          </div>

          {/* Primary H1 */}
          <h1 className="hero-title">
            Exclusive Villa Township in Hyderabad
          </h1>

          {/* Supporting Heading */}
          <p className="hero-subheading">
            Spacious Villas with Picturesque Pathways &amp; Rich Finishes
          </p>

          {/* Supporting Description */}
          <p className="hero-description">
            Surrounded by pristine landscapes and tree-lined avenues, experience an eco-friendly lifestyle designed for comfortable community living.
          </p>

          {/* Call-to-Action Buttons */}
          <div className="hero-cta-group">
            <button
              className="btn-primary hero-btn"
              onClick={onOpenEnquiry}
              aria-label="Enquire about Maytri Ambhuja Villas"
            >
              <span>Enquire Now</span>
              <div className="btn-icon-bubble">
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </div>
            </button>

            <button
              className="btn-glass hero-btn"
              onClick={onOpenBrochure}
              aria-label="Download Maytri Ambhuja Project Brochure"
            >
              <Download size={15} strokeWidth={2} />
              <span>Download Brochure</span>
            </button>
          </div>
        </div>

        {/* Hero Visual Highlights Strip */}
        <div className="hero-highlights-strip" role="region" aria-label="Key Township Highlights">
          <div className="highlights-grid">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="highlight-item">
                  <div className="highlight-icon-box">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <div className="highlight-text">
                    <span className="highlight-title">{item.title}</span>
                    <span className="highlight-subtitle">{item.subtitle}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

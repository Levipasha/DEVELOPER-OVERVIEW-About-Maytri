import React, { useState } from 'react';
import { Eye, Sparkles, Building, Maximize2 } from 'lucide-react';

export default function ClubHouse({ onOpenLightbox }) {
  const clubhouseImages = [
    {
      src: '/images/009.jpeg',
      alt: 'Maytri Ambhuja 90,000 S.ft Grand Club House',
      title: 'Grand Club House Architecture',
      caption: '90,000 S.ft of world-class leisure, sports and wellness facilities'
    },
    {
      src: '/images/008.jpeg',
      alt: 'Maytri Ambhuja Clubhouse Pool Deck & Facade',
      title: 'Clubhouse Pool Deck & Leisure Wing',
      caption: 'Resort-inspired contemporary architecture overlooking swimming deck'
    },
    {
      src: '/images/010.jpeg',
      alt: 'Maytri Ambhuja Resort Swimming Pool & Palm Promenade',
      title: 'Resort Swimming Pool & Promenade',
      caption: 'Lush palm-fringed swimming pool with family recreation zones'
    },
    {
      src: '/images/002.jpeg',
      alt: 'Maytri Ambhuja Aerial Township & Central Park',
      title: 'Aerial View & Park Integration',
      caption: 'Seamless connection to the 4.5+ acres central landscaped park'
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="clubhouse" className="section-wrapper clubhouse-section" aria-label="Clubhouse Showcase">
      <div className="section-container">
        <div className="clubhouse-header-grid">
          <div>
            <span className="eyebrow-tag">RESORT-STYLE LIVING</span>
            <h2 className="section-title">
              Club House
            </h2>
          </div>
          <div className="clubhouse-intro-box">
            <p className="section-lead-text">
              Indulge in resort-style amenities at the Club House designed to enhance your well-being and offer a luxurious escape within your own community. Also enjoy a dedicated central park of 4.5 acres.
            </p>
            <div className="club-badge-row">
              <span className="pill-badge">90,000 S.ft Club House</span>
              <span className="pill-badge">4.5 Acres Central Park</span>
            </div>
          </div>
        </div>

        {/* Interactive Gallery Showcase */}
        <div className="clubhouse-gallery-container">
          {/* Main Featured View */}
          <div
            className="clubhouse-main-display"
            onClick={() => onOpenLightbox(clubhouseImages, activeIndex)}
            role="button"
            tabIndex={0}
            aria-label={`View full image: ${clubhouseImages[activeIndex].title}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                onOpenLightbox(clubhouseImages, activeIndex);
              }
            }}
          >
            <img
              src={clubhouseImages[activeIndex].src}
              alt={clubhouseImages[activeIndex].alt}
              className="clubhouse-featured-img"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/hero-bg.png";
              }}
            />
            <div className="clubhouse-overlay-card">
              <div className="overlay-info">
                <span className="overlay-tag">Featured View</span>
                <h3 className="overlay-title">{clubhouseImages[activeIndex].title}</h3>
                <p className="overlay-caption">{clubhouseImages[activeIndex].caption}</p>
              </div>
              <div className="overlay-zoom-btn" title="Expand view">
                <Maximize2 size={18} />
              </div>
            </div>
          </div>

          {/* Thumbnail Selectors */}
          <div className="clubhouse-thumbs-grid">
            {clubhouseImages.map((img, idx) => (
              <button
                key={idx}
                className={`thumb-card ${activeIndex === idx ? 'thumb-card--active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select ${img.title}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="thumb-img"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/hero-bg.png";
                  }}
                />
                <div className="thumb-info">
                  <span className="thumb-title">{img.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { Maximize2, Filter } from 'lucide-react';

export default function Elevations({ onOpenLightbox }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const galleryItems = [
    {
      src: '/images/005.jpeg',
      alt: 'Maytri Ambhuja Villa 305 Front Elevation',
      title: 'Modern Villa Front Elevation',
      category: 'villas'
    },
    {
      src: '/images/004.jpeg',
      alt: 'Maytri Ambhuja Villa Streetscape with Families',
      title: 'Villa Enclave Streetscape',
      category: 'villas'
    },
    {
      src: '/images/006.jpeg',
      alt: 'Maytri Ambhuja Private Villa Terrace & Sun Deck',
      title: 'Private Villa Terrace & Sun Deck',
      category: 'villas'
    },
    {
      src: '/images/001.jpeg',
      alt: 'Maytri Ambhuja Grand Entrance Arch & Security Portal',
      title: 'Grand Entrance Portal',
      category: 'landscape'
    },
    {
      src: '/images/003.jpeg',
      alt: 'Maytri Ambhuja Boulevard Entrance Gate',
      title: 'Boulevard Entrance Gate',
      category: 'landscape'
    },
    {
      src: '/images/007.jpeg',
      alt: 'Maytri Ambhuja Tree-Lined Avenue & Cycling Pathways',
      title: 'Avenue Boulevard & Pathways',
      category: 'landscape'
    },
    {
      src: '/images/002.jpeg',
      alt: 'Maytri Ambhuja Aerial Master Layout & 4.5 Acres Park',
      title: 'Aerial Master Township Layout',
      category: 'landscape'
    },
    {
      src: '/images/009.jpeg',
      alt: 'Maytri Ambhuja 90,000 S.ft Grand Club House Architecture',
      title: '90,000 S.ft Grand Clubhouse',
      category: 'leisure'
    },
    {
      src: '/images/008.jpeg',
      alt: 'Maytri Ambhuja Clubhouse Swimming Pool Deck',
      title: 'Clubhouse Swimming Pool Deck',
      category: 'leisure'
    },
    {
      src: '/images/010.jpeg',
      alt: 'Maytri Ambhuja Resort-Style Lap Pool & Promenade',
      title: 'Resort Swimming Pool & Deck',
      category: 'leisure'
    }
  ];

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="elevations" className="section-wrapper elevations-section" aria-label="Villa Elevations and Community Gallery">
      <div className="section-container">
        <div className="section-header text-center">
          <span className="eyebrow-tag">ARCHITECTURAL DESIGN</span>
          <h2 className="section-title">
            Villa Elevations
          </h2>
          <p className="section-subtitle">
            Explore the architectural elevations and landscaped community spaces designed for an elegant villa lifestyle.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="gallery-filter-bar">
          <button
            className={`filter-btn ${activeFilter === 'all' ? 'filter-btn--active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Views ({galleryItems.length})
          </button>
          <button
            className={`filter-btn ${activeFilter === 'villas' ? 'filter-btn--active' : ''}`}
            onClick={() => setActiveFilter('villas')}
          >
            Villa Elevations
          </button>
          <button
            className={`filter-btn ${activeFilter === 'landscape' ? 'filter-btn--active' : ''}`}
            onClick={() => setActiveFilter('landscape')}
          >
            Parks &amp; Landscapes
          </button>
          <button
            className={`filter-btn ${activeFilter === 'leisure' ? 'filter-btn--active' : ''}`}
            onClick={() => setActiveFilter('leisure')}
          >
            Sports &amp; Amenities
          </button>
        </div>

        {/* Masonry / Grid Gallery */}
        <div className="elevations-grid">
          {filteredItems.map((item, idx) => (
            <div
              key={idx}
              className="elevation-card"
              onClick={() => onOpenLightbox(filteredItems, idx)}
              role="button"
              tabIndex={0}
              aria-label={`View ${item.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onOpenLightbox(filteredItems, idx);
                }
              }}
            >
              <div className="elevation-img-wrapper">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="elevation-img"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/hero-bg.png";
                  }}
                />
                <div className="elevation-hover-overlay">
                  <span className="elevation-zoom-icon">
                    <Maximize2 size={20} />
                  </span>
                  <div className="elevation-details">
                    <h3 className="elevation-title">{item.title}</h3>
                    <span className="elevation-category">{item.alt}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

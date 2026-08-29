import React, { useState } from 'react';
import { Maximize2, Filter } from 'lucide-react';

export default function Elevations({ onOpenLightbox }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const galleryItems = [
    {
      src: '/images/Gallery/villas/villa1.webp',
      alt: 'Maytri Ambhuja luxury villa elevation 1',
      title: 'Villa Elevation - Type A',
      category: 'villas'
    },
    {
      src: '/images/Gallery/villas/villa2.webp',
      alt: 'Maytri Ambhuja luxury villa elevation 2',
      title: 'Villa Elevation - Type B',
      category: 'villas'
    },
    {
      src: '/images/Gallery/villas/villa3.webp',
      alt: 'Maytri Ambhuja modern villa facade',
      title: 'Villa Elevation - Street View',
      category: 'villas'
    },
    {
      src: '/images/Gallery/villas/villa4.webp',
      alt: 'Maytri Ambhuja spacious villa elevation',
      title: 'Contemporary Villa Architecture',
      category: 'villas'
    },
    {
      src: '/images/Gallery/villas/villa5.webp',
      alt: 'Maytri Ambhuja contemporary villa exterior',
      title: 'Premium Villa Corner View',
      category: 'villas'
    },
    {
      src: '/images/Gallery/villas/villa6.webp',
      alt: 'Maytri Ambhuja premium villa design',
      title: 'Architectural Elevation Detail',
      category: 'villas'
    },
    {
      src: '/images/Gallery/PARK_DAY_ED.webp',
      alt: 'Maytri Ambhuja central landscaped park',
      title: '4.5 Acres Central Park',
      category: 'landscape'
    },
    {
      src: '/images/Gallery/Park_Top View.webp',
      alt: 'Maytri Ambhuja central park top view',
      title: 'Park Aerial Landscape',
      category: 'landscape'
    },
    {
      src: '/images/Gallery/Amphitheatre.webp',
      alt: 'Maytri Ambhuja open amphitheatre',
      title: 'Open Amphitheatre',
      category: 'leisure'
    },
    {
      src: '/images/Gallery/Pool.webp',
      alt: 'Maytri Ambhuja resort swimming pool',
      title: 'Resort Swimming Pool',
      category: 'leisure'
    },
    {
      src: '/images/Gallery/Kids Play_02.webp',
      alt: 'Maytri Ambhuja children playing area',
      title: 'Dedicated Kids Play Zone',
      category: 'leisure'
    },
    {
      src: '/images/Gallery/Cricket Pitch.webp',
      alt: 'Maytri Ambhuja sports cricket pitch',
      title: 'Cricket Net Pitch',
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

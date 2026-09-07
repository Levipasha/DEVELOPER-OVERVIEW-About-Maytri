import React, { useState } from 'react';
import { Layers, Maximize2, FileText, ArrowUpRight, Compass } from 'lucide-react';

export default function FloorPlans({ onOpenEnquiry, onOpenLightbox }) {
  const [selectedConfig, setSelectedConfig] = useState('222-east');
  const [activeFloorTab, setActiveFloorTab] = useState('ground');

  const configurations = [
    {
      id: '222-east',
      name: '222 SQ Yards East Facing',
      area: '222 SQ YDS',
      facing: 'East Facing',
      groundSft: '1397.37 SFT',
      firstSft: '1397.371 SFT',
      secondSft: '561.55 SFT',
      totalSft: '3356.291 SFT',
      floors: [
        {
          id: 'ground',
          name: 'Ground Floor Plan',
          area: '1397.37 SFT',
          img: '/images/Villa Floor Plan Renders/222 East Facing/222eastGroundFloor.webp',
          alt: 'Maytri Ambhuja 222 SQ Yards East Facing Ground Floor Plan'
        },
        {
          id: 'first',
          name: 'First Floor Plan',
          area: '1397.371 SFT',
          img: '/images/Villa Floor Plan Renders/222 East Facing/222eastFirstfloor.webp',
          alt: 'Maytri Ambhuja 222 SQ Yards East Facing First Floor Plan'
        },
        {
          id: 'terrace',
          name: 'Terrace Floor Plan',
          area: '561.55 SFT',
          img: '/images/Villa Floor Plan Renders/222 East Facing/222eastterracefloor.webp',
          alt: 'Maytri Ambhuja 222 SQ Yards East Facing Terrace Floor Plan'
        }
      ]
    },
    {
      id: '222-west',
      name: '222 SQ Yards West Facing',
      area: '222 SQ YDS',
      facing: 'West Facing',
      groundSft: 'Available on Request',
      firstSft: 'Available on Request',
      secondSft: 'Available on Request',
      totalSft: 'Spacious 3-Level Layout',
      floors: [
        {
          id: 'ground',
          name: 'Ground Floor Plan',
          area: 'Layout on Request',
          img: '/images/Villa Floor Plan Renders/222 East Facing/222eastGroundFloor.webp',
          alt: 'Maytri Ambhuja 222 SQ Yards West Facing Ground Floor'
        }
      ]
    },
    {
      id: '300-east',
      name: '300 SQ Yards East Facing',
      area: '300 SQ YDS',
      facing: 'East Facing',
      groundSft: 'Available on Request',
      firstSft: 'Available on Request',
      secondSft: 'Available on Request',
      totalSft: 'Expansive Luxury Layout',
      floors: [
        {
          id: 'ground',
          name: 'Ground Floor Plan',
          area: 'Layout on Request',
          img: '/images/Villa Floor Plan Renders/222 East Facing/222eastFirstfloor.webp',
          alt: 'Maytri Ambhuja 300 SQ Yards East Facing Ground Floor'
        }
      ]
    },
    {
      id: '300-west',
      name: '300 SQ Yards West Facing',
      area: '300 SQ YDS',
      facing: 'West Facing',
      groundSft: 'Available on Request',
      firstSft: 'Available on Request',
      secondSft: 'Available on Request',
      totalSft: 'Expansive Luxury Layout',
      floors: [
        {
          id: 'ground',
          name: 'Ground Floor Plan',
          area: 'Layout on Request',
          img: '/images/Villa Floor Plan Renders/222 East Facing/222eastterracefloor.webp',
          alt: 'Maytri Ambhuja 300 SQ Yards West Facing Ground Floor'
        }
      ]
    }
  ];

  const currentConfig = configurations.find(c => c.id === selectedConfig) || configurations[0];
  const activeFloor = currentConfig.floors.find(f => f.id === activeFloorTab) || currentConfig.floors[0];

  return (
    <section id="floorplans" className="section-wrapper floorplans-section" aria-label="Villa Floor Plans">
      <div className="section-container">
        <div className="section-header text-center">
          <span className="eyebrow-tag">SPACIOUS ARCHITECTURE</span>
          <h2 className="section-title">
            Villa Floor Plans
          </h2>
          <p className="section-subtitle">
            Explore villa floor plans designed around spacious layouts and comfortable family living.
          </p>
        </div>

        {/* Configuration Tabs */}
        <div className="config-tabs-row" role="tablist">
          {configurations.map((config) => (
            <button
              key={config.id}
              role="tab"
              aria-selected={selectedConfig === config.id}
              className={`config-tab-btn ${selectedConfig === config.id ? 'config-tab-btn--active' : ''}`}
              onClick={() => {
                setSelectedConfig(config.id);
                setActiveFloorTab(config.floors[0].id);
              }}
            >
              <span className="config-tab-name">{config.name}</span>
            </button>
          ))}
        </div>

        {/* Floor Plan Display Card */}
        <div className="floorplan-card">
          <div className="floorplan-grid">
            {/* Left Column: Measurements & Floor Level Tabs */}
            <div className="floorplan-specs-col">
              <div className="specs-header">
                <div className="facing-badge">
                  <Compass size={14} />
                  <span>{currentConfig.facing}</span>
                </div>
                <h3 className="specs-config-title">{currentConfig.name}</h3>
              </div>

              {/* Area Breakdown Table */}
              <div className="area-metrics-list">
                <div className="area-metric-row">
                  <span className="area-lbl">GROUND FLOOR</span>
                  <span className="area-val">{currentConfig.groundSft}</span>
                </div>
                <div className="area-metric-row">
                  <span className="area-lbl">FIRST FLOOR</span>
                  <span className="area-val">{currentConfig.firstSft}</span>
                </div>
                <div className="area-metric-row">
                  <span className="area-lbl">SECOND FLOOR</span>
                  <span className="area-val">{currentConfig.secondSft}</span>
                </div>
                <div className="area-metric-row area-metric-row--total">
                  <span className="area-lbl">TOTAL SBUA</span>
                  <span className="area-val highlight-val">{currentConfig.totalSft}</span>
                </div>
              </div>

              {/* Floor Level Selector */}
              {currentConfig.floors.length > 1 && (
                <div className="floor-level-nav">
                  <span className="floor-nav-lbl">Select Floor Level:</span>
                  <div className="floor-level-btns">
                    {currentConfig.floors.map((floor) => (
                      <button
                        key={floor.id}
                        className={`floor-btn ${activeFloorTab === floor.id ? 'floor-btn--active' : ''}`}
                        onClick={() => setActiveFloorTab(floor.id)}
                      >
                        {floor.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="floorplan-cta-box">
                <button
                  className="btn-primary w-full"
                  onClick={onOpenEnquiry}
                  aria-label="Enquire for Floor Plan Details"
                >
                  <span>Enquire for Floor Plan Details</span>
                  <ArrowUpRight size={15} strokeWidth={2.5} />
                </button>
              </div>
            </div>

            {/* Right Column: Blueprint / Floor Render Viewer */}
            <div className="floorplan-viewer-col">
              <div
                className="blueprint-frame"
                onClick={() => onOpenLightbox(
                  currentConfig.floors.map(f => ({ src: f.img, alt: f.alt, title: `${currentConfig.name} - ${f.name}` })),
                  currentConfig.floors.findIndex(f => f.id === activeFloorTab)
                )}
                role="button"
                tabIndex={0}
                aria-label={`View full blueprint: ${activeFloor.name}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onOpenLightbox(
                      currentConfig.floors.map(f => ({ src: f.img, alt: f.alt, title: `${currentConfig.name} - ${f.name}` })),
                      currentConfig.floors.findIndex(f => f.id === activeFloorTab)
                    );
                  }
                }}
              >
                <img
                  src={activeFloor.img}
                  alt={activeFloor.alt}
                  className="blueprint-img"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/005.jpeg";
                  }}
                />
                <div className="blueprint-overlay">
                  <div className="blueprint-tag">
                    <Layers size={14} />
                    <span>{activeFloor.name} • {activeFloor.area}</span>
                  </div>
                  <div className="blueprint-zoom-btn">
                    <Maximize2 size={16} />
                    <span>Enlarge</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

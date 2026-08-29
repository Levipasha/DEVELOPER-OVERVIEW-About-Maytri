import React from 'react';
import { Map, Building2, Trees, Compass } from 'lucide-react';

export default function ProjectHighlights() {
  const stats = [
    {
      value: '55',
      unit: 'Acres',
      label: 'Project Area',
      icon: Map,
      description: 'Master-planned gated villa township in Hyderabad'
    },
    {
      value: '90,000',
      unit: 'S.ft',
      label: 'Club House',
      icon: Building2,
      description: 'Grand clubhouse with resort-style amenities'
    },
    {
      value: '4.5+',
      unit: 'Acres',
      label: 'Central Landscape',
      icon: Trees,
      description: 'Dedicated green park and expansive open environments'
    },
    {
      value: '55%',
      unit: 'Open',
      label: 'Open Space',
      icon: Compass,
      description: 'Pristine tree-lined avenues and wide open spaces'
    }
  ];

  return (
    <section className="section-wrapper highlights-section" aria-label="Project Statistics">
      <div className="section-container">
        <div className="section-header text-center">
          <span className="eyebrow-tag">MASTER PLAN OVERVIEW</span>
          <h2 className="section-title">
            The Crown of Maytri Group
          </h2>
          <p className="section-subtitle">
            Crafted with expansive scales and thoughtful architectural planning across Hyderabad.
          </p>
        </div>

        <div className="stats-box-grid">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="stat-card">
                <div className="stat-card-icon">
                  <Icon size={24} strokeWidth={1.8} />
                </div>
                <div className="stat-card-number">
                  <span className="stat-num-value">{item.value}</span>
                  <span className="stat-num-unit">{item.unit}</span>
                </div>
                <h3 className="stat-card-label">{item.label}</h3>
                <p className="stat-card-desc">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

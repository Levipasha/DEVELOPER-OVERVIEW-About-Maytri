import React from 'react';
import { ShieldCheck, Phone, Mail, Globe, MapPin, ArrowUp } from 'lucide-react';
import { CLOUDINARY_MEDIA } from '../services/mediaConfig';

export default function Footer({ onOpenPrivacy }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Club House', href: '#clubhouse' },
    { name: 'Elevations', href: '#elevations' },
    { name: 'Floor Plans', href: '#floorplans' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Location Map', href: '#location' },
    { name: 'Specifications', href: '#specifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="site-footer" aria-label="Site Footer">
      <div className="footer-main-container">
        <div className="footer-grid">
          {/* Column 1: Brand & RERA */}
          <div className="footer-brand-col">
            <img
              src={CLOUDINARY_MEDIA.logo}
              alt="Maytri Ambhuja Logo"
              className="footer-logo-img"
            />
            <p className="footer-brand-tagline">
              Exclusive Villa Township in Hyderabad by Maytri Group.
            </p>
            <div className="footer-rera-box">
              <ShieldCheck size={16} className="text-cyan" />
              <div>
                <span className="footer-rera-lbl">Telangana RERA Reg.</span>
                <strong className="footer-rera-num">P02400007647</strong>
              </div>
            </div>
            <p className="footer-firm-note">
              Maytri Group — 13+ years of reputed real-estate craftsmanship in Hyderabad.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-nav-list">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="footer-nav-link">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Site Office */}
          <div className="footer-office-col">
            <h4 className="footer-heading">Site Office</h4>
            <address className="footer-address">
              Survey no: 156, ORR Exit-11,<br />
              Pedda Amberpet, Hyderabad,<br />
              Telangana 501511.
            </address>

            <h4 className="footer-heading mt-4">Head Office</h4>
            <address className="footer-address">
              4th Floor, Trendz Trinity, Plot No 18,<br />
              Madhapur, Gafoornagar, Hyderabad,<br />
              Telangana 500081.
            </address>
          </div>

          {/* Column 4: Contact Channels */}
          <div className="footer-contact-col">
            <h4 className="footer-heading">Contact Details</h4>
            <ul className="footer-contact-list">
              <li>
                <a href="tel:04024200456" className="footer-contact-link">
                  <Phone size={15} className="text-cyan" />
                  <span>040-24200456</span>
                </a>
              </li>
              <li>
                <a href="mailto:sales@maytrigroup.in" className="footer-contact-link">
                  <Mail size={15} className="text-cyan" />
                  <span>sales@maytrigroup.in</span>
                </a>
              </li>
              <li>
                <a href="https://www.maytrigroup.in" target="_blank" rel="noopener noreferrer" className="footer-contact-link">
                  <Globe size={15} className="text-cyan" />
                  <span>www.maytrigroup.in</span>
                </a>
              </li>
            </ul>

            <button onClick={scrollToTop} className="footer-scroll-top-btn" aria-label="Scroll to top of page">
              <ArrowUp size={16} />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-bar">
          <p className="footer-copyright">
            &copy; 2024 MAYTRI GROUP, All Rights Reserved.
          </p>
          <div className="footer-legal-links">
            <button className="legal-link-btn" onClick={onOpenPrivacy}>
              Privacy Policy
            </button>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
            <a 
              href="http://localhost:5174" 
              target="_blank" 
              rel="noreferrer" 
              className="legal-link-btn"
              style={{ color: '#2dd4bf', textDecoration: 'none' }}
            >
              Admin Lead Portal ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

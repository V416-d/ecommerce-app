import React from 'react';

const HeroBanner = () => (
  <div className="hero">
    <div className="wrap hero-grid">
      <div>
        <span className="hero-eyebrow">OBJECTS FOR EVERYDAY USE — NO. 01</span>
        <h1>Things Worth Keeping</h1>
        <p>
          A small, slow-growing catalog of well-made objects — ceramics,
          brass, oak, wool. Each piece is chosen because it earns its place
          on a shelf, not just a sale.
        </p>
        <button type="button" className="hero-cta">
          Browse the catalog →
        </button>
      </div>
      <div className="hero-panel">
        <img
          src="https://picsum.photos/seed/folio-hero/700/700"
          alt="Featured object from the FOLIO catalog"
        />
        <div className="hero-panel-tag">
          <span>FEATURED</span>
          <span>FL-0042</span>
        </div>
      </div>
    </div>
  </div>
);

export default HeroBanner;

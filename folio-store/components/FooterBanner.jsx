import React from 'react';

const FooterBanner = () => (
  <div className="wrap">
    <div className="footer-banner">
      <div>
        <h3>The Winter Restock</h3>
        <p>
          Wool throws and brass lighting are back in stock for the season —
          made in small batches, so the catalog sells through quickly.
        </p>
        <button type="button" className="footer-banner-cta">
          Shop the restock
        </button>
      </div>
      <img
        src="https://picsum.photos/seed/folio-restock/600/500"
        alt="Winter restock objects"
      />
    </div>
  </div>
);

export default FooterBanner;

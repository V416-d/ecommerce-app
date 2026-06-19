import React from 'react';

const Footer = () => (
  <footer className="site-footer">
    <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
      <span>FOLIO — OBJECT CATALOG</span>
      <span>EST. {new Date().getFullYear()}</span>
    </div>
  </footer>
);

export default Footer;

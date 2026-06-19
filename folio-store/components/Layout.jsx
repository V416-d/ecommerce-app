import React from 'react';
import Head from 'next/head';
import Navbar from './Navbar';
import Footer from './Footer';
import Cart from './Cart';
import { useStateContext } from '../context/StateContext';
import { sanityConfigured } from '../lib/client';

const Layout = ({ children, title = 'FOLIO — Object Catalog' }) => {
  const { showCart } = useStateContext();

  return (
    <div>
      <Head>
        <title>{title}</title>
        <meta
          name="description"
          content="FOLIO is a small catalog of well-made everyday objects."
        />
      </Head>

      {!sanityConfigured && (
        <div className="setup-notice">
          Showing sample products — connect a Sanity project to manage your
          real catalog. See <code>README.md</code> for setup.
        </div>
      )}

      <Navbar />
      <main>{children}</main>
      <Footer />
      {showCart && <Cart />}
    </div>
  );
};

export default Layout;

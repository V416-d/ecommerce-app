import React from 'react';
import Layout from '../components/Layout';
import HeroBanner from '../components/HeroBanner';
import FooterBanner from '../components/FooterBanner';
import ProductCard from '../components/ProductCard';
import { getAllProducts } from '../lib/queries';

const Home = ({ products }) => (
  <Layout>
    <HeroBanner />
    <div className="wrap">
      <div className="section-heading">
        <h2>The Catalog</h2>
        <span className="mono">{products.length} OBJECTS</span>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
    <FooterBanner />
  </Layout>
);

export async function getServerSideProps() {
  const products = await getAllProducts();
  return { props: { products } };
}

export default Home;

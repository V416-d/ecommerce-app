import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { AiOutlineMinus, AiOutlinePlus } from 'react-icons/ai';
import { getAllProducts, getProductBySlug } from '../../lib/queries';
import { useStateContext } from '../../context/StateContext';

const ProductDetail = ({ product }) => {
  const [qty, setQty] = useState(1);
  const { onAdd, setShowCart } = useStateContext();

  if (!product) {
    return (
      <Layout>
        <div className="wrap" style={{ padding: '80px 0' }}>
          <p>This object couldn&apos;t be found.</p>
        </div>
      </Layout>
    );
  }

  const inc = () => setQty((q) => q + 1);
  const dec = () => setQty((q) => (q > 1 ? q - 1 : 1));

  return (
    <Layout title={`${product.name} — FOLIO`}>
      <div className="wrap product-detail">
        <div className="product-detail-img">
          {product.image && <img src={product.image} alt={product.name} />}
        </div>
        <div className="product-detail-info">
          <span className="sku mono">{product.sku}</span>
          <h1>{product.name}</h1>
          <p className="price mono">${product.price}</p>
          <p className="details">{product.details}</p>

          <div className="qty-row">
            <button type="button" className="qty-btn" onClick={dec}>
              <AiOutlineMinus size={12} />
            </button>
            <span className="qty-value mono">{qty}</span>
            <button type="button" className="qty-btn" onClick={inc}>
              <AiOutlinePlus size={12} />
            </button>
          </div>

          <div className="btn-row">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onAdd(product, qty)}
            >
              Add to bag
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                onAdd(product, qty);
                setShowCart(true);
              }}
            >
              Add & checkout
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export async function getStaticPaths() {
  const products = await getAllProducts();
  return {
    paths: products.map((p) => ({ params: { slug: p.slug } })),
    fallback: 'blocking',
  };
}

export async function getStaticProps({ params }) {
  const product = await getProductBySlug(params.slug);
  return { props: { product }, revalidate: 60 };
}

export default ProductDetail;

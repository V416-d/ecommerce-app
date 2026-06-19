import React from 'react';
import Link from 'next/link';

const ProductCard = ({ product }) => {
  const { slug, image, name, sku, price } = product;

  return (
    <Link href={`/product/${slug}`} className="product-card">
      <div className="product-card-img">
        {image && <img src={image} alt={name} loading="lazy" />}
      </div>
      <span className="product-card-sku mono">{sku}</span>
      <div className="product-card-name-row">
        <h3>{name}</h3>
        <span className="product-card-leader" />
        <span className="product-card-price">${price}</span>
      </div>
    </Link>
  );
};

export default ProductCard;

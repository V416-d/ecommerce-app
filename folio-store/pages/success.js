import React, { useEffect } from 'react';
import Link from 'next/link';
import Layout from '../components/Layout';
import { useStateContext } from '../context/StateContext';

const Success = () => {
  const { resetCart } = useStateContext();

  useEffect(() => {
    resetCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Layout title="Order confirmed — FOLIO">
      <div className="success-wrap">
        <span className="mark">ORDER CONFIRMED</span>
        <h1>Thank you</h1>
        <p>
          Your order has been placed. A confirmation and shipping details
          will follow by email once it leaves the workshop.
        </p>
        <Link href="/" className="hero-cta">
          Back to the catalog →
        </Link>
      </div>
    </Layout>
  );
};

export default Success;

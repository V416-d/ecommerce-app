import React from 'react';
import Link from 'next/link';
import { AiOutlineShopping } from 'react-icons/ai';
import { useStateContext } from '../context/StateContext';

const Navbar = () => {
  const { showCart, setShowCart, totalQuantities } = useStateContext();

  return (
    <div className="navbar">
      <div className="wrap navbar-inner">
        <Link href="/" className="navbar-logo">
          FOLIO<span>.</span>
        </Link>
        <button
          type="button"
          className="cart-icon-btn"
          onClick={() => setShowCart(!showCart)}
        >
          <AiOutlineShopping size={18} />
          Bag
          <span className="cart-count">{totalQuantities}</span>
        </button>
      </div>
    </div>
  );
};

export default Navbar;

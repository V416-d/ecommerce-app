import React, { useState } from 'react';
import {
  AiOutlineMinus,
  AiOutlinePlus,
  AiOutlineLeft,
  AiOutlineShopping,
} from 'react-icons/ai';
import { TiDeleteOutline } from 'react-icons/ti';
import toast from 'react-hot-toast';
import { useStateContext } from '../context/StateContext';

const Cart = () => {
  const {
    setShowCart,
    totalPrice,
    totalQuantities,
    cartItems,
    toggleCartItemQuantity,
    onRemove,
  } = useStateContext();

  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cartItems }),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || 'Checkout is not set up yet.');
        setLoading(false);
        return;
      }

      window.location.href = data.url;
    } catch (err) {
      toast.error('Something went wrong starting checkout.');
      setLoading(false);
    }
  };

  return (
    <>
      <div className="cart-overlay" onClick={() => setShowCart(false)} />
      <div className="cart-wrapper">
        <button
          type="button"
          className="cart-heading"
          onClick={() => setShowCart(false)}
        >
          <AiOutlineLeft />
          <span className="heading">Your Bag</span>
          <span className="cart-num-items">({totalQuantities} items)</span>
        </button>

        <div className="cart-items">
          {cartItems.length < 1 && (
            <div className="empty-cart">
              <AiOutlineShopping size={64} />
              <p>Your bag is empty.</p>
            </div>
          )}

          {cartItems.map((item) => (
            <div className="cart-item" key={item._id}>
              <img src={item.image} alt={item.name} />
              <div>
                <p className="cart-item-name">{item.name}</p>
                <p className="cart-item-price mono">${item.price}</p>
                <div className="cart-item-qty">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() =>
                      toggleCartItemQuantity(item._id, 'dec')
                    }
                  >
                    <AiOutlineMinus size={12} />
                  </button>
                  <span className="qty-value mono">{item.quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() =>
                      toggleCartItemQuantity(item._id, 'inc')
                    }
                  >
                    <AiOutlinePlus size={12} />
                  </button>
                </div>
              </div>
              <button
                type="button"
                className="cart-item-remove"
                onClick={() => onRemove(item)}
              >
                <TiDeleteOutline size={20} />
              </button>
            </div>
          ))}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-bottom">
            <div className="cart-total">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <button
              type="button"
              className="checkout-btn"
              onClick={handleCheckout}
              disabled={loading}
            >
              {loading ? 'Redirecting…' : 'Pay with Stripe'}
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;

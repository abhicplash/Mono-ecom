import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../../redux/features/cart/cartSlice";

import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <section className="empty-cart">
        <div className="empty-cart-icon">
          <ShoppingBag size={35} strokeWidth={1.3} />
        </div>

        <h1>Your bag is empty</h1>
        <p>Looks like you haven't added anything to your bag yet.</p>

        <Link to="/products" className="continue-shopping">
          Explore Collection <ArrowRight size={16} />
        </Link>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="cart-header">
        <div>
          <p className="cart-eyebrow">YOUR SELECTION</p>
          <h1>Shopping Bag</h1>
          <p className="cart-subtitle">
            You have {totalItems} items in your bag.
          </p>
        </div>

        <button
          className="clear-cart-btn"
          onClick={() => dispatch(clearCart())}
        >
          Clear Bag
        </button>
      </div>

      <div className="cart-layout">
        {/* Cart Products */}
        <div className="cart-products">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-item-image">
                <img src={item.thumbnail} alt={item.title} />
              </div>

              <div className="cart-item-details">
                <div className="cart-item-info">
                  <h3>{item.title}</h3>

                  <p className="cart-item-price">${item.price.toFixed(2)}</p>
                </div>

                <div className="cart-item-actions">
                  <div className="quantity-control">
                    <button
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => dispatch(increaseQuantity(item.id))}
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    className="remove-item-btn"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    <Trash2 size={14} />
                    Remove
                  </button>
                </div>
              </div>

              <div className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <aside className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal ({totalItems} items)</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span className="shipping-text">Calculated at checkout</span>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-total">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <button className="checkout-btn" disabled>
            Checkout <ArrowRight size={17} />
          </button>

          <Link to="/products" className="back-to-shopping">
            Continue Shopping
          </Link>

          <p className="secure-checkout">Secure checkout coming soon</p>
        </aside>
      </div>
    </section>
  );
}

export default Cart;

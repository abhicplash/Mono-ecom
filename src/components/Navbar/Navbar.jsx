
import React from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, UserRound } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";

import { useSelector } from "react-redux";
import { useAuth } from "../../context/AuthContext";

import "./Navbar.css";

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const { user, loading } = useAuth();

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        MONO<span>.</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Collection</Link>
        <Link to="/about">About</Link>
      </div>

      <div className="nav-actions">
        {!loading && (
          <div className="auth-links">
            {user ? (
              <>
                <span className="user-name">
                  <UserRound size={17} />
                  {user.displayName || user.email}
                </span>

                <button
                  className="logout-link"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="login-link">
                  Login
                </Link>

                <Link to="/register" className="signup-link">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}

        <Link to="/cart" className="cart-link">
          <ShoppingBag size={21} strokeWidth={1.6} />

          <span className="cart-text">Cart</span>

          {cartCount > 0 && (
            <span className="cart-count">{cartCount}</span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;

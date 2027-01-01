
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  UserRound,
  Menu,
  X,
} from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";

import { useSelector } from "react-redux";
import { useAuth } from "../../context/AuthContext";

import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const cartItems = useSelector((state) => state.cart.items);
  const { user, loading } = useAuth();

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setMenuOpen(false);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">

      {/* Brand */}
      <Link to="/" className="brand" onClick={closeMenu}>
        MONO<span>.</span>
      </Link>

      {/* Desktop Navigation */}
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Collection</Link>
        <Link to="/about">About</Link>
      </div>

      {/* Actions */}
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

        {/* Cart */}
        <Link to="/cart" className="cart-link">
          <ShoppingBag size={21} strokeWidth={1.6} />
          <span className="cart-text">Cart</span>

          {cartCount > 0 && (
            <span className="cart-count">{cartCount}</span>
          )}
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "active" : ""}`}>

        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/products" onClick={closeMenu}>Collection</Link>
        <Link to="/about" onClick={closeMenu}>About</Link>

        <div className="mobile-auth">

          {!loading && (
            user ? (
              <>
                <span className="mobile-user">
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
                <Link to="/login" onClick={closeMenu}>Login</Link>
                <Link
                  to="/register"
                  className="mobile-signup"
                  onClick={closeMenu}
                >
                  Sign Up
                </Link>
              </>
            )
          )}

        </div>
      </div>

    </nav>
  );
};

export default Navbar;

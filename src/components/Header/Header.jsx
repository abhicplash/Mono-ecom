
import {
  ShoppingBag,
  Search,
  Heart,
  ShoppingCart,
  UserRound,
  ChevronDown,
} from "lucide-react";

import "./Header.css";

function Header() {
  return (
    <header className="header">

      {/* Logo */}
      <div className="header-logo">
        <ShoppingBag size={36} strokeWidth={2.5} />
        <h2>
          Shop<span>Sphere</span>
        </h2>
      </div>

      {/* Search Bar */}
      <div className="search-container">
        <Search size={21} />
        <input
          type="text"
          placeholder="Search for products..."
        />
      </div>

      {/* Navigation */}
      <nav className="header-nav">
        <a href="/" className="active">Home</a>
        <a href="/products">Products</a>
        <a href="/offers">Offers</a>
      </nav>

      {/* Header Actions */}
      <div className="header-actions">

        <button className="header-icon" aria-label="Wishlist">
          <Heart size={25} />
        </button>

        <button className="header-icon cart-icon" aria-label="Shopping cart">
          <ShoppingCart size={27} />
          <span className="cart-count">0</span>
        </button>

        <button className="profile-button" aria-label="Profile">
          <UserRound size={24} />
          <ChevronDown size={16} />
        </button>

      </div>

    </header>
  );
}

export default Header;

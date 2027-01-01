
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { ShoppingBag, Check } from "lucide-react";

import "./ProductCard.css";
import { addToCart } from "../../redux/features/cart/cartSlice";

const ProductCard = ({ item, index }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [added, setAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();

    dispatch(addToCart(item));

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  const handleExplore = (e) => {
    e.stopPropagation();
    navigate(`/products/${item.id}`);
  };

  return (
    <article
      className="product-card"
      onClick={() => navigate(`/products/${item.id}`)}
    >
      <div className="image-wrapper">
        <img src={item.thumbnail} alt={item.title} />

        <span className="product-number">
          {String(index + 1).padStart(2, "0")}
        </span>

        <button
          className="quick-view"
          onClick={handleExplore}
        >
          Explore <span>↗</span>
        </button>
      </div>

      <div className="product-details">
        <div className="product-meta">
          <span>{item.category}</span>
          <span>★ {item.rating}</span>
        </div>

        <h3>{item.title}</h3>

        <div className="product-footer">
          <span className="price">
            ${item.price.toFixed(2)}
          </span>

          <span className="view-label">
            VIEW DETAILS ↗
          </span>
        </div>

        <button
          className={`add-cart-btn ${added ? "added" : ""}`}
          onClick={handleAddToCart}
        >
          {added ? (
            <>
              <Check size={15} />
              ADDED TO BAG
            </>
          ) : (
            <>
              <ShoppingBag size={15} />
              ADD TO BAG
            </>
          )}
        </button>
      </div>
    </article>
  );
};

export default ProductCard;

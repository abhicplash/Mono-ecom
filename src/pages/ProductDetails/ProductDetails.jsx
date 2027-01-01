import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./ProductDetails.css";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/features/cart/cartSlice";

const ProductDetails = () => {
  const { id } = useParams();

  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProduct() {
      try {
        setLoading(true);

        const response = await fetch(`https://dummyjson.com/products/${id}`);

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();
        setProduct(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    getProduct();
  }, [id]);

  if (loading) return <p className="detail-message">Loading product...</p>;

  if (error) return <p className="detail-message">{error}</p>;

  return (
    <main className="product-detail-page">
      <Link to="/products" className="back-link">
        ← BACK TO COLLECTION
      </Link>

      <div className="detail-container">
        <div className="detail-image">
          <img src={product.thumbnail} alt={product.title} />
        </div>

        <div className="detail-content">
          <span className="detail-category">{product.category}</span>

          <h1>{product.title}</h1>

          <div className="detail-rating">★ {product.rating} / 5</div>

          <h2>${product.price.toFixed(2)}</h2>

          <p className="detail-description">{product.description}</p>

          <div className="availability">
            <span></span>
            {product.availabilityStatus}
          </div>

          <button
            className="cart-button"
            onClick={() => dispatch(addToCart(product))}
          >
            ADD TO CART ↗
          </button>

          <div className="detail-extra">
            <p>
              Category <span>{product.category}</span>
            </p>
            <p>
              Brand <span>{product.brand || "MONO Selection"}</span>
            </p>
            <p>
              SKU <span>{product.sku}</span>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetails;

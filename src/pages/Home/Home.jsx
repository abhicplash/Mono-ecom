
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import ProductCard from "../../components/ProductCard/ProductCard";

import "./Home.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const getFeaturedProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://dummyjson.com/products?limit=3",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch featured products.");
        }

        const data = await response.json();

        setProducts(data.products || []);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
          console.error("Featured products error:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    getFeaturedProducts();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <main className="home-page">

      {/* HERO SECTION */}

      <section className="home-hero">
        <div className="hero-content">
          <span className="hero-tag">
            A MORE CONSIDERED WAY TO SHOP
          </span>

          <h1>
            Find beauty in
            <br />
            <i>the everyday.</i>
          </h1>

          <p>
            Discover thoughtfully selected essentials that bring simplicity,
            style and meaning to everyday living.
          </p>

          <Link to="/products" className="hero-btn">
            EXPLORE COLLECTION <span>↗</span>
          </Link>
        </div>

        <div className="hero-visual">
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1000"
              alt="Minimal lifestyle interior"
              fetchPriority="high"
            />
          </div>

          <div className="hero-image-caption">
            <span>01 / THE ART OF SIMPLE LIVING</span>
            <span>MONO. COLLECTION</span>
          </div>
        </div>

        <div className="hero-side-text">
          CURATED FOR EVERYDAY LIVING
        </div>
      </section>

      {/* INTRO SECTION */}

      <section className="home-intro">
        <span className="section-label">
          THE MONO PHILOSOPHY
        </span>

        <h2>
          Good design isn't about having more.
          <br />
          It's about choosing <i>better.</i>
        </h2>

        <p>
          We believe the things around us should feel as good as they look.
          Explore a collection created with simplicity in mind.
        </p>
      </section>

      {/* FEATURED PRODUCTS */}

      <section className="featured-section">
        <div className="featured-heading">
          <div>
            <span className="section-label">
              HANDPICKED FOR YOU
            </span>

            <h2>Featured collection</h2>
          </div>

          <Link to="/products" className="text-link">
            VIEW ALL PRODUCTS ↗
          </Link>
        </div>

        {/* Loading State */}

        {loading && (
          <div className="home-status" aria-live="polite">
            Loading featured products...
          </div>
        )}

        {/* Error State */}

        {!loading && error && (
          <div className="home-status error-message">
            <p>{error}</p>
          </div>
        )}

        {/* Empty State */}

        {!loading && !error && products.length === 0 && (
          <div className="home-status">
            No featured products available right now.
          </div>
        )}

        {/* Products */}

        {!loading && !error && products.length > 0 && (
          <div className="products-grid">
            {products.map((item, index) => (
              <ProductCard
                key={item.id}
                item={item}
                index={index}
              />
            ))}
          </div>
        )}
      </section>

      {/* EDITORIAL SECTION */}

      <section className="editorial-section">
        <div className="editorial-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
            alt="Curated retail environment"
            loading="lazy"
          />
        </div>

        <div className="editorial-content">
          <span className="section-label">
            OUR APPROACH
          </span>

          <h2>
            Less noise.
            <br />
            More <i>meaning.</i>
          </h2>

          <p>
            We believe shopping should be an experience worth enjoying.
            Every collection is an invitation to discover something special.
          </p>

          <Link to="/products" className="editorial-link">
            DISCOVER OUR WORLD ↗
          </Link>
        </div>
      </section>

      {/* CATEGORY SECTION */}

      <section className="category-section">
        <span className="section-label">
          EXPLORE YOUR INTERESTS
        </span>

        <h2>Find your something.</h2>

        <div className="category-list">
          <Link to="/products?group=beauty">
            <span>01</span>
            Beauty & Care
            <span>↗</span>
          </Link>

          <Link to="/products?group=fashion">
            <span>02</span>
            Fashion & Style
            <span>↗</span>
          </Link>

          <Link to="/products?group=home">
            <span>03</span>
            Home & Living
            <span>↗</span>
          </Link>

          <Link to="/products?group=essentials">
            <span>04</span>
            Everyday Essentials
            <span>↗</span>
          </Link>
        </div>
      </section>

    </main>
  );
};

export default Home;

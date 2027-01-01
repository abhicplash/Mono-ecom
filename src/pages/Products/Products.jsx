
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";

import ProductCard from "../../components/ProductCard/ProductCard";
import "./Products.css";

const categoryGroups = {
  beauty: ["beauty", "fragrances", "skin-care"],

  fashion: [
    "tops",
    "mens-shirts",
    "mens-shoes",
    "mens-watches",
    "womens-bags",
    "womens-dresses",
    "womens-jewellery",
    "womens-shoes",
    "womens-watches",
    "sunglasses",
  ],

  home: ["furniture", "home-decoration", "kitchen-accessories"],

  essentials: [
    "groceries",
    "sports-accessories",
    "mobile-accessories",
  ],
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [dbText, setDbText] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const selectedGroup = searchParams.get("group") || "";

  // Fetch Products
  useEffect(() => {
    const getProductsData = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://dummyjson.com/products?limit=0"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products.");
        }

        const data = await response.json();

        setProducts(data.products);
      } catch (error) {
        setError(error.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    getProductsData();
  }, []);

  // Debounce Search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDbText(searchText);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchText]);

  // Filter Products
  const filteredData = products.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(dbText.toLowerCase());

    const selectedCategories = categoryGroups[selectedGroup];

    const matchesCategory = selectedCategories
      ? selectedCategories.includes(item.category)
      : true;

    return matchesSearch && matchesCategory;
  });

  // Clear Filter
  const clearFilter = () => {
    setSearchParams({});
  };

  return (
    <main className="products-page">

      {/* Header */}
      <section className="products-header">
        <span className="section-label">
          THE MONO COLLECTION
        </span>

        <h1>
          Objects of <em>desire.</em>
        </h1>

        <p>
          Thoughtfully selected pieces for everyday living.
        </p>
      </section>

      {/* Search */}
      <section className="products-toolbar">
        <div className="search-wrapper">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search your collection..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>

        <span className="product-count">
          {filteredData.length} PRODUCTS
        </span>
      </section>

      {/* Active Filter */}
      {selectedGroup && (
        <div className="active-filter">
          <span>Showing: {selectedGroup}</span>

          <button onClick={clearFilter}>
            CLEAR FILTER ✕
          </button>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <p className="status-message">
          Loading collection...
        </p>
      )}

      {/* Error */}
      {!loading && error && (
        <p className="status-message error-message">
          {error}
        </p>
      )}

      {/* Products */}
      {!loading && !error && (
        <>
          {filteredData.length > 0 ? (
            <div className="products-grid">
              {filteredData.map((item, index) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No products found.</h2>

              <p>
                Try another search or explore a different category.
              </p>

              {selectedGroup && (
                <button onClick={clearFilter}>
                  CLEAR CATEGORY FILTER
                </button>
              )}
            </div>
          )}
        </>
      )}

    </main>
  );
};

export default Products;

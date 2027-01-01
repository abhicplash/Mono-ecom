import React, { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    getProducts();
  }, []);

  async function getProducts() {
    const produtsJson = await fetch("https://dummyjson.com/products");
    const productData = await produtsJson.json();
    setProducts(productData.products);
  }

  return (
    <div>
      {console.log(products)}
      <h1>Products</h1>
    </div>
  );
};

export default Products;

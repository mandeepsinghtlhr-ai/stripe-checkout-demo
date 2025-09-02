import React from "react";

const products = [
  { id: "prod_1", name: "T-Shirt", price: 20 },
  { id: "prod_2", name: "Shoes", price: 50 },
  { id: "prod_3", name: "Watch", price: 75 },
];

function ProductList({ addToCart }) {
  return (
    <div className="products">
      <h2>Products</h2>
      {products.map(product => (
        <div key={product.id} className="product-card">
          <h3>{product.name}</h3>
          <p>${product.price}</p>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;

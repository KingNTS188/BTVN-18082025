import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 10, width: 200 }}>
      <img
        src={product.image}
        alt={product.title}
        style={{ height: 150, objectFit: "contain" }}
      />
      <h4>{product.title.slice(0, 30)}...</h4>
      <p>${product.price}</p>
      <Link to={`/product/${product.id}`}>Xem chi tiết</Link>
    </div>
  );
}

export default ProductCard;

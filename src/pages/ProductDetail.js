import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(AuthContext);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: 600, margin: "20px auto", textAlign: "center" }}>
      <img src={product.image} alt={product.title} style={{ width: 200 }} />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <h3>${product.price}</h3>
      <button onClick={() => addToCart(product)}>Thêm vào giỏ hàng</button>
      <br />
      <br />
      <Link to="/">Quay lại</Link>
    </div>
  );
}

export default ProductDetail;

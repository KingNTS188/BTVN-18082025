import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Cart() {
  const { cart } = useContext(AuthContext);

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div style={{ maxWidth: 600, margin: "20px auto" }}>
      <h2>Giỏ hàng</h2>
      {cart.length === 0 ? (
        <p>Chưa có sản phẩm</p>
      ) : (
        <>
          <ul>
            {cart.map((p, i) => (
              <li key={i}>
                {p.title} - ${p.price}
              </li>
            ))}
          </ul>
          <h3>Tổng tiền: ${total.toFixed(2)}</h3>
        </>
      )}
    </div>
  );
}

export default Cart;

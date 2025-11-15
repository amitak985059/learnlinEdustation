import React from "react";

const Cart = ({ cart, removeFromCart }) => {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h2>🛒 Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item) => (
          <div
            key={item._id}
            style={{
              borderBottom: "1px solid #ccc",
              padding: "10px 0",
            }}
          >
            <h4>{item.name}</h4>
            <p>
              ${item.price} x {item.quantity}
            </p>
            <button
              onClick={() => removeFromCart(item._id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Remove
            </button>
          </div>
        ))
      )}
      <h3>Total: ${total}</h3>
    </div>
  );
};

export default Cart;

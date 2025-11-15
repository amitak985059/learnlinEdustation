import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductList from "./components/ProductList";
import Filter from "./components/Filter";
import Cart from "./components/Cart";

function App() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5001/api/products").then((res) => {
      setProducts(res.data);
    });
  }, []);

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  const addToCart = (product) => {
    const existing = cart.find((item) => item._id === product._id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item._id !== id));
  };

  return (
    <div style={{ display: "flex", gap: "2rem", padding: "2rem" }}>
      <div style={{ flex: 2 }}>
        <h1>🛍️ Product Store</h1>
        <Filter setCategory={setCategory} />
        <ProductList products={filteredProducts} addToCart={addToCart} />
      </div>
      <div style={{ flex: 1 }}>
        <Cart cart={cart} removeFromCart={removeFromCart} />
      </div>
    </div>
  );
}

export default App;

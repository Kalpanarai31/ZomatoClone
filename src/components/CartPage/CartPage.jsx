import React, { useState } from "react";

// Sample cart data
const initialCartItems = [
  { id: 1, name: "Pizza", price: 12.99, quantity: 1 },
  { id: 2, name: "Burger", price: 8.99, quantity: 2 },
  { id: 3, name: "Pasta", price: 10.99, quantity: 1 },
];

const CartPage = () => {
  const [cartItems, setCartItems] = useState(initialCartItems);

  // Update quantity (increment/decrement)
  const updateQuantity = (id, delta) => {
    const updatedItems = cartItems.map((item) =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    );
    setCartItems(updatedItems);
  };

  // Remove item from cart
  const removeItem = (id) => {
    const updatedItems = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedItems);
  };

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container" style={styles.container}>
      <h1 style={styles.header}>Shopping Cart</h1>
      {cartItems.length > 0 ? (
        <>
          <div style={styles.cartItems}>
            {cartItems.map((item) => (
              <div key={item.id} style={styles.item}>
                <span style={styles.name}>{item.name}</span>
                <span style={styles.price}>${item.price.toFixed(2)}</span>
                <div style={styles.quantity}>
                  <button
                    style={styles.button}
                    onClick={() => updateQuantity(item.id, -1)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    style={styles.button}
                    onClick={() => updateQuantity(item.id, 1)}
                  >
                    +
                  </button>
                </div>
                <span style={styles.subtotal}>
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
                <button
                  style={styles.removeButton}
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <h2 style={styles.total}>Total: ${totalPrice.toFixed(2)}</h2>
        </>
      ) : (
        <h2 style={styles.empty}>Your cart is empty!</h2>
      )}
    </div>
  );
};

// Inline styles for the cart page
const styles = {
  container: { padding: "20px", maxWidth: "800px", margin: "0 auto" },
  header: { textAlign: "center", marginBottom: "20px" },
  cartItems: { border: "1px solid #ddd", borderRadius: "8px", padding: "20px" },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #eee",
    padding: "10px 0",
  },
  name: { flex: "1", fontWeight: "bold" },
  price: { flex: "1", textAlign: "center" },
  quantity: {
    flex: "1",
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },
  button: {
    padding: "5px 10px",
    cursor: "pointer",
    backgroundColor: "#007BFF",
    color: "#fff",
    border: "none",
  },
  subtotal: { flex: "1", textAlign: "center" },
  removeButton: {
    backgroundColor: "#DC3545",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
  },
  total: { textAlign: "right", marginTop: "20px" },
  empty: { textAlign: "center", marginTop: "50px" },
};

export default CartPage;
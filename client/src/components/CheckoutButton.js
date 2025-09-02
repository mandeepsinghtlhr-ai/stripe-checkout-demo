import React from "react";

function CheckoutButton({ cart }) {
  const handleCheckout = async () => {
    const res = await fetch("http://localhost:5000/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cartItems: cart }),
    });
    const data = await res.json();
    window.location.href = data.url;
  };

  return (
    <button className="checkout-btn" onClick={handleCheckout}>
      Checkout
    </button>
  );
}

export default CheckoutButton;

import React from "react";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("pk_test_yourPublishableKey");

function App() {
  const handleCheckout = async () => {
    const res = await fetch("http://localhost:4242/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" }
    });

    const data = await res.json();
    const stripe = await stripePromise;
    await stripe.redirectToCheckout({ sessionId: data.id });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Stripe Checkout Demo</h1>
      <button
        onClick={handleCheckout}
        style={{ padding: "12px 24px", fontSize: "16px" }}
      >
        Pay ₹500
      </button>
    </div>
  );
}

export default App;

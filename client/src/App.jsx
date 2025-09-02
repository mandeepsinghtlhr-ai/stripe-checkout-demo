import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("pk_test_12345"); // Replace with your Stripe Test Publishable Key

function App() {
  const handleCheckout = async () => {
    const stripe = await stripePromise;

    await stripe.redirectToCheckout({
      lineItems: [{ price: "price_12345", quantity: 1 }], // Replace with your Stripe Test Price ID
      mode: "payment",
      successUrl: "https://your-portfolio.netlify.app?success=true",
      cancelUrl: "https://your-portfolio.netlify.app?canceled=true",
    });
  };

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Stripe Checkout Demo</h1>
      <p className="mb-6">Buy Product XYZ for ₹499</p>
      <button
        onClick={handleCheckout}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
      >
        Pay Now
      </button>
    </div>
  );
}

export default App;

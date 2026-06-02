import React, { useState } from "react";
import axios from "axios";
import { FaRupeeSign } from "react-icons/fa";

function Payments() {
  const [loading, setLoading] = useState(false);
  const [customAmount, setCustomAmount] = useState("");

  const selectedCreatorId = "6a1664113831864660a83663";

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async (amount) => {
    try {
      setLoading(true);

      const loaded = await loadRazorpay();
      if (!loaded) {
        alert("Failed to load Razorpay SDK");
        return;
      }

      const token = localStorage.getItem("token");
      const user = JSON.parse(localStorage.getItem("user"));

      if (!token) {
        alert("User not logged in");
        return;
      }

      const { data } = await axios.post(
        "http://localhost:5000/api/support/create-payment",
        {
          creatorId: selectedCreatorId,
          amount,
          message: "Great work creator ❤️",
          isAnonymous: false,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        },
      );

      if (!data?.key || !data?.order) {
        alert("Payment initialization failed");
        return;
      }

      const options = {
        key: data.key,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "Creator Connect",
        description: "Support your favorite creator",
        order_id: data.order.id,

        handler: async function (response) {
          try {
            await axios.post(
              "http://localhost:5000/api/support/verify-payment",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                supportId: data.supportId,
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              },
            );

            alert("Payment Successful 🎉");
          } catch (err) {
            console.log(err);
            alert("Payment verification failed");
          }
        },

        prefill: {
          name: user?.name || "Supporter",
          email: user?.email || "",
        },

        theme: {
          color: "#7C3AED",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.log(error);
      alert(error?.response?.data?.message || "Payment Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800">
          Support Creators 💜
        </h1>
        <p className="text-gray-500 mt-2">
          Choose a plan or enter custom amount
        </p>
      </div>

      {/* Custom Amount */}
      <div className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow mb-10">
        <h2 className="text-lg font-semibold mb-3">Custom Support</h2>

        <div className="flex items-center border rounded-lg p-2">
          <FaRupeeSign className="text-purple-600 mr-2" />
          <input
            type="number"
            placeholder="Enter amount in INR"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            className="w-full outline-none"
          />
        </div>

        <button
          onClick={() => handlePayment(Number(customAmount))}
          disabled={loading || !customAmount}
          className="w-full mt-4 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
        >
          Pay Custom Amount
        </button>
      </div>

      {/* Plans */}
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {/* Starter */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold">Starter</h2>
          <p className="text-3xl font-bold mt-2">₹99</p>
          <p className="text-gray-500 mt-2">Basic support</p>

          <button
            onClick={() => handlePayment(99)}
            disabled={loading}
            className="w-full mt-5 bg-purple-600 text-white py-2 rounded-lg"
          >
            Support ₹99
          </button>
        </div>

        {/* Popular */}
        <div className="bg-purple-600 text-white p-6 rounded-2xl shadow-lg scale-105">
          <h2 className="text-xl font-semibold">Popular</h2>
          <p className="text-3xl font-bold mt-2">₹499</p>
          <p className="mt-2 opacity-80">Most chosen plan</p>

          <button
            onClick={() => handlePayment(499)}
            disabled={loading}
            className="w-full mt-5 bg-white text-purple-600 py-2 rounded-lg font-semibold"
          >
            Support ₹499
          </button>
        </div>

        {/* Premium */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold">Premium</h2>
          <p className="text-3xl font-bold mt-2">₹999</p>
          <p className="text-gray-500 mt-2">Top supporter tier</p>

          <button
            onClick={() => handlePayment(999)}
            disabled={loading}
            className="w-full mt-5 bg-yellow-500 text-white py-2 rounded-lg"
          >
            Support ₹999
          </button>
        </div>
      </div>
    </div>
  );
}

export default Payments;

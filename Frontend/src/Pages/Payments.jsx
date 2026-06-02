
import React, { useState } from "react";
import axios from "axios";
import { FaRupeeSign } from "react-icons/fa";
import { useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";

function Payments() {
  const {creatorId}=useParams();
  console.log(creatorId);
  const [loading, setLoading] = useState(false);
  const [customAmount, setCustomAmount] = useState("");
  const navigate=useNavigate();
  // const creatorId = "6a1664113831864660a83663";

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  
  const verifyPayment = async (payload) => {
    const token = localStorage.getItem("token");

    const { data } = await axios.post(
      "http://localhost:5000/api/support/verify-payment",
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      }
    );

    return data;
  };

  // ---------------- PAYMENT HANDLER ----------------
  const handlePayment = async (amount) => {
    try {
      if (!amount || amount <= 0) {
        alert("Enter valid amount");
        return;
      }

      setLoading(true);

      const loaded = await loadRazorpay();
      if (!loaded) {
        alert("Razorpay SDK failed to load");
        return;
      }

      const token = localStorage.getItem("token");

      // CREATE ORDER
      const { data } = await axios.post(
        "http://localhost:5000/api/support/create-payment",
        {
          creatorId,
          amount,
          message: "Great work creator 🎉",
          isAnonymous: false,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        }
      );

      if (!data?.order) {
        alert("Order not created");
        return;
      }

      // OPEN RAZORPAY
      const options = {
        key: data.key || import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "Creator Connect",
        description: "Support Creator",
        order_id: data.order.id,

        handler: async function (response) {
          try {
            await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              supportId: data.supportId,
            });
            navigate('/supporters');
            toast.success("Payment Successfully Done")
          } catch (err) {
            console.log(err);
            toast.error("Payment verification failed")
          
          }
        },

        theme: {
          color: "#9333EA",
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">

      {/* HEADER */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800">
          Support Creators 💜
        </h1>
        <p className="text-gray-500 mt-2">
          Choose a plan or enter custom amount
        </p>
      </div>

      {/* CUSTOM AMOUNT BOX */}
      <div className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow mb-10">
        <h2 className="text-lg font-semibold mb-4">
          Custom Support (INR)
        </h2>

        <div className="flex items-center border rounded-lg px-3 py-2">
          <FaRupeeSign className="text-purple-600 mr-2" />
          <input
            type="number"
            placeholder="Enter amount"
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

      {/* PRESET PLANS */}
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">

        {/* Starter */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold">Starter</h2>
          <p className="text-3xl font-bold mt-2">₹99</p>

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
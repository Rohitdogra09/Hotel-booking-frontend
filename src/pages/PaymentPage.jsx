import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

function PaymentPage() {
  const { bookingId, amount } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [error, setError] = useState("");

  const handlePayment = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await API.post("/api/payments", {
        bookingId: parseInt(bookingId),
        userId: user.id,
        amount: parseFloat(amount),
        paymentMethod,
      });
      if (res.data.status === "SUCCESS") {
        alert("🎉 Payment Successful! Booking Confirmed!");
        navigate("/my-bookings");
      } else {
        setError("Payment failed. Please try again.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-blue-600 mb-2">
          Complete Payment
        </h2>
        <p className="text-gray-500 text-sm mb-6">
          Booking ID: #{bookingId}
        </p>

        <div className="bg-blue-50 rounded-xl p-4 mb-6 text-center">
          <p className="text-gray-500 text-sm">Total Amount</p>
          <p className="text-4xl font-bold text-blue-600 mt-1">
            ₹{parseFloat(amount).toLocaleString()}
          </p>
        </div>

        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <div className="mb-6">
          <p className="text-sm font-medium text-gray-700 mb-3">
            Select Payment Method
          </p>
          <div className="grid grid-cols-3 gap-3">
            {["UPI", "CREDIT_CARD", "DEBIT_CARD",
              "NET_BANKING", "WALLET", "CASH"].map((method) => (
              <button
                key={method}
                onClick={() => setPaymentMethod(method)}
                className={`py-2 px-3 rounded-lg border text-xs font-medium transition ${
                  paymentMethod === method
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-600 border-gray-300 hover:border-blue-400"
                }`}
              >
                {method.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handlePayment}
          disabled={loading}
          className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition font-bold text-lg"
        >
          {loading ? "Processing..." : `Pay ₹${parseFloat(amount).toLocaleString()}`}
        </button>

        <p className="text-center text-xs text-gray-400 mt-4">
          🔒 Secure payment simulation
        </p>
      </div>
    </div>
  );
}

export default PaymentPage;
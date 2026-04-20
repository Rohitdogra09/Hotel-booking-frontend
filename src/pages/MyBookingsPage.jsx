import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

function MyBookingsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    API.get(`/api/bookings/user/${user.id}`)
      .then((res) => setBookings(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user]);

  // ✅ Cancel booking handler
  const handleCancel = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;
    try {
      await API.put(`/api/bookings/${bookingId}/cancel`);
      // Update local state
      setBookings(bookings.map((b) =>
        b.id === bookingId ? { ...b, status: "CANCELLED" } : b
      ));
      alert("Booking cancelled successfully! Room is now available.");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to cancel booking");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "CONFIRMED":  return "bg-green-100 text-green-600";
      case "PENDING":    return "bg-yellow-100 text-yellow-600";
      case "CANCELLED":  return "bg-red-100 text-red-600";
      case "COMPLETED":  return "bg-blue-100 text-blue-600";
      default:           return "bg-gray-100 text-gray-600";
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-gray-500">Loading your bookings...</p>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        My Bookings
      </h1>

      {bookings.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg">No bookings yet.</p>
          <button
            onClick={() => navigate("/hotels")}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Browse Hotels
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">
                    {booking.hotelName}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Room {booking.roomNumber} — {booking.roomType}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">
                    Ref: {booking.bookingReference}
                  </p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusColor(booking.status)}`}>
                  {booking.status}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-400 text-xs">Check-in</p>
                  <p className="font-medium text-gray-700">
                    {booking.checkInDate}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs">Check-out</p>
                  <p className="font-medium text-gray-700">
                    {booking.checkOutDate}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs">Total</p>
                  <p className="font-bold text-blue-600">
                    ₹{booking.totalAmount?.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* ✅ Cancel button — only for PENDING or CONFIRMED */}
              {(booking.status === "PENDING" ||
                booking.status === "CONFIRMED") && (
                <button
                  onClick={() => handleCancel(booking.id)}
                  className="mt-4 bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm hover:bg-red-200 transition font-medium"
                >
                  Cancel Booking
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookingsPage;
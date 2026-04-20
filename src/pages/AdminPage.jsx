import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

function AdminPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Tab state — switch between Hotels and Rooms
  const [activeTab, setActiveTab] = useState("hotels");
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Hotel form state
  const [hotelForm, setHotelForm] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    country: "India",
    zipCode: "",
    phone: "",
    email: "",
    description: "",
    starRating: 3,
    status: "ACTIVE",
  });

  // Room form state
  const [roomForm, setRoomForm] = useState({
    roomNumber: "",
    roomType: "DELUXE",
    pricePerNight: "",
    maxOccupancy: 2,
    description: "",
    amenities: "",
    status: "AVAILABLE",
    hotelId: "",
  });

  // Redirect if not admin
  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (user.role !== "ADMIN" && user.role !== "HOTEL_MANAGER") {
      alert("Access denied! Admins only.");
      navigate("/hotels");
      return;
    }
    // Load hotels for room form dropdown
    API.get("/api/hotels")
      .then((res) => setHotels(res.data))
      .catch(console.error);
  }, [user]);

  // Handle hotel form change
  const handleHotelChange = (e) => {
    setHotelForm({ ...hotelForm, [e.target.name]: e.target.value });
  };

  // Handle room form change
  const handleRoomChange = (e) => {
    setRoomForm({ ...roomForm, [e.target.name]: e.target.value });
  };

  // Submit hotel form
  const handleAddHotel = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await API.post("/api/hotels", {
        ...hotelForm,
        starRating: parseInt(hotelForm.starRating),
      });
      setSuccess("✅ Hotel added successfully!");
      // Reset form
      setHotelForm({
        name: "", address: "", city: "", state: "",
        country: "India", zipCode: "", phone: "",
        email: "", description: "", starRating: 3, status: "ACTIVE",
      });
      // Refresh hotels list
      const res = await API.get("/api/hotels");
      setHotels(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add hotel");
    } finally {
      setLoading(false);
    }
  };

  // Submit room form
  const handleAddRoom = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await API.post("/api/rooms", {
        ...roomForm,
        pricePerNight: parseFloat(roomForm.pricePerNight),
        maxOccupancy: parseInt(roomForm.maxOccupancy),
        hotelId: parseInt(roomForm.hotelId),
      });
      setSuccess("✅ Room added successfully!");
      // Reset room form
      setRoomForm({
        roomNumber: "", roomType: "DELUXE", pricePerNight: "",
        maxOccupancy: 2, description: "", amenities: "",
        status: "AVAILABLE", hotelId: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add room");
    } finally {
      setLoading(false);
    }
  };

  // Delete hotel
  const handleDeleteHotel = async (id) => {
    if (!window.confirm("Are you sure you want to delete this hotel?")) return;
    try {
      await API.delete(`/api/hotels/${id}`);
      setHotels(hotels.filter((h) => h.id !== id));
      setSuccess("✅ Hotel deleted successfully!");
    } catch (err) {
      setError("Failed to delete hotel");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Admin Dashboard 🛠️
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage hotels and rooms
          </p>
        </div>
        <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
          {user?.role}
        </span>
      </div>

      {/* Success / Error messages */}
      {success && (
        <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4 text-sm">
          {success}
        </div>
      )}
      {error && (
        <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => { setActiveTab("hotels"); setSuccess(""); setError(""); }}
          className={`px-5 py-2 rounded-lg font-medium text-sm transition ${
            activeTab === "hotels"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          🏨 Add Hotel
        </button>
        <button
          onClick={() => { setActiveTab("rooms"); setSuccess(""); setError(""); }}
          className={`px-5 py-2 rounded-lg font-medium text-sm transition ${
            activeTab === "rooms"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          🛏️ Add Room
        </button>
        <button
          onClick={() => { setActiveTab("list"); setSuccess(""); setError(""); }}
          className={`px-5 py-2 rounded-lg font-medium text-sm transition ${
            activeTab === "list"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          📋 View Hotels
        </button>
      </div>

      {/* ─── ADD HOTEL TAB ─── */}
      {activeTab === "hotels" && (
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold text-gray-700 mb-5">
            Add New Hotel
          </h2>
          <form onSubmit={handleAddHotel} className="space-y-4">

            {/* Name */}
            <input
              name="name"
              placeholder="Hotel Name *"
              value={hotelForm.name}
              onChange={handleHotelChange}
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            {/* Address */}
            <input
              name="address"
              placeholder="Address *"
              value={hotelForm.address}
              onChange={handleHotelChange}
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            {/* City + State */}
            <div className="flex gap-3">
              <input
                name="city"
                placeholder="City *"
                value={hotelForm.city}
                onChange={handleHotelChange}
                required
                className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="state"
                placeholder="State *"
                value={hotelForm.state}
                onChange={handleHotelChange}
                required
                className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Country + Zip */}
            <div className="flex gap-3">
              <input
                name="country"
                placeholder="Country"
                value={hotelForm.country}
                onChange={handleHotelChange}
                className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="zipCode"
                placeholder="ZIP Code"
                value={hotelForm.zipCode}
                onChange={handleHotelChange}
                className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Phone + Email */}
            <div className="flex gap-3">
              <input
                name="phone"
                placeholder="Phone"
                value={hotelForm.phone}
                onChange={handleHotelChange}
                className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="email"
                type="email"
                placeholder="Email"
                value={hotelForm.email}
                onChange={handleHotelChange}
                className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Description */}
            <textarea
              name="description"
              placeholder="Hotel Description"
              value={hotelForm.description}
              onChange={handleHotelChange}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            {/* Star Rating + Status */}
            <div className="flex gap-3">
              <div className="w-1/2">
                <label className="text-sm font-medium text-gray-700">
                  Star Rating
                </label>
                <select
                  name="starRating"
                  value={hotelForm.starRating}
                  onChange={handleHotelChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  {[1, 2, 3, 4, 5].map((s) => (
                    <option key={s} value={s}>{s} Star</option>
                  ))}
                </select>
              </div>
              <div className="w-1/2">
                <label className="text-sm font-medium text-gray-700">
                  Status
                </label>
                <select
                  name="status"
                  value={hotelForm.status}
                  onChange={handleHotelChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              {loading ? "Adding Hotel..." : "➕ Add Hotel"}
            </button>
          </form>
        </div>
      )}

      {/* ─── ADD ROOM TAB ─── */}
      {activeTab === "rooms" && (
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold text-gray-700 mb-5">
            Add New Room
          </h2>
          <form onSubmit={handleAddRoom} className="space-y-4">

            {/* Select Hotel */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Select Hotel *
              </label>
              <select
                name="hotelId"
                value={roomForm.hotelId}
                onChange={handleRoomChange}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="">-- Select Hotel --</option>
                {hotels.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name} — {h.city}
                  </option>
                ))}
              </select>
            </div>

            {/* Room Number + Type */}
            <div className="flex gap-3">
              <input
                name="roomNumber"
                placeholder="Room Number *"
                value={roomForm.roomNumber}
                onChange={handleRoomChange}
                required
                className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <select
                name="roomType"
                value={roomForm.roomType}
                onChange={handleRoomChange}
                className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="SINGLE">SINGLE</option>
                <option value="DOUBLE">DOUBLE</option>
                <option value="TWIN">TWIN</option>
                <option value="DELUXE">DELUXE</option>
                <option value="SUITE">SUITE</option>
                <option value="PENTHOUSE">PENTHOUSE</option>
              </select>
            </div>

            {/* Price + Occupancy */}
            <div className="flex gap-3">
              <input
                name="pricePerNight"
                type="number"
                placeholder="Price Per Night (₹) *"
                value={roomForm.pricePerNight}
                onChange={handleRoomChange}
                required
                min={1}
                className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="maxOccupancy"
                type="number"
                placeholder="Max Occupancy *"
                value={roomForm.maxOccupancy}
                onChange={handleRoomChange}
                required
                min={1}
                max={10}
                className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Amenities */}
            <input
              name="amenities"
              placeholder="Amenities (e.g. WiFi, AC, TV, Mini Bar)"
              value={roomForm.amenities}
              onChange={handleRoomChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            {/* Description */}
            <textarea
              name="description"
              placeholder="Room Description"
              value={roomForm.description}
              onChange={handleRoomChange}
              rows={2}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            {/* Status */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Status
              </label>
              <select
                name="status"
                value={roomForm.status}
                onChange={handleRoomChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="AVAILABLE">AVAILABLE</option>
                <option value="MAINTENANCE">MAINTENANCE</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              {loading ? "Adding Room..." : "➕ Add Room"}
            </button>
          </form>
        </div>
      )}

      {/* ─── VIEW HOTELS TAB ─── */}
      {activeTab === "list" && (
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold text-gray-700 mb-5">
            All Hotels ({hotels.length})
          </h2>

          {hotels.length === 0 ? (
            <p className="text-gray-400 text-center py-8">
              No hotels added yet.
            </p>
          ) : (
            <div className="space-y-3">
              {hotels.map((hotel) => (
                <div
                  key={hotel.id}
                  className="flex justify-between items-center border border-gray-200 rounded-lg p-4"
                >
                  <div>
                    <h3 className="font-bold text-gray-800">{hotel.name}</h3>
                    <p className="text-gray-500 text-sm">
                      📍 {hotel.city}, {hotel.state} —
                      {"⭐".repeat(hotel.starRating)}
                    </p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      hotel.status === "ACTIVE"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}>
                      {hotel.status}
                    </span>
                    <button
                      onClick={() => handleDeleteHotel(hotel.id)}
                      className="bg-red-100 text-red-600 px-3 py-1 rounded-lg text-sm hover:bg-red-200 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default AdminPage;
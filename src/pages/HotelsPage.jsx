import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function HotelsPage() {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    API.get("/api/hotels")
      .then((res) => setHotels(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = hotels.filter((h) =>
    h.name.toLowerCase().includes(search.toLowerCase()) ||
    h.city.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-gray-500 text-lg">Loading hotels...</p>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Find Your Perfect Stay 🏨
      </h1>
      <p className="text-gray-500 mb-6">
        Discover amazing hotels across India
      </p>

      <input
        type="text"
        placeholder="Search by hotel name or city..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-8 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
      />

      {filtered.length === 0 ? (
        <p className="text-center text-gray-400 mt-10">
          No hotels found.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((hotel) => (
            <div
              key={hotel.id}
              onClick={() => navigate(`/hotels/${hotel.id}`)}
              className="bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer overflow-hidden border border-gray-100"
            >
              <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-40 flex items-center justify-center">
                <span className="text-white text-5xl">🏨</span>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-gray-800 text-lg">
                    {hotel.name}
                  </h3>
                  <span className="text-yellow-500 text-sm">
                    {"⭐".repeat(hotel.starRating)}
                  </span>
                </div>
                <p className="text-gray-500 text-sm mt-1">
                  📍 {hotel.city}, {hotel.state}
                </p>
                <p className="text-gray-400 text-xs mt-2">
                  {hotel.description}
                </p>
                <div className="mt-4 flex justify-between items-center">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    hotel.status === "ACTIVE"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}>
                    {hotel.status}
                  </span>
                  <button className="text-blue-600 text-sm font-medium hover:underline">
                    View Rooms →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default HotelsPage;
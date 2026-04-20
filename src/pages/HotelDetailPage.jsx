import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

function HotelDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [hotel, setHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      API.get(`/api/hotels/${id}`),
      API.get(`/api/rooms/hotel/${id}/available`)
    ])
    .then(([hotelRes, roomsRes]) => {
      setHotel(hotelRes.data);
      setRooms(roomsRes.data);
    })
    .catch(console.error)
    .finally(() => setLoading(false));
  }, [id]);

  const handleBookRoom = (room) => {
    if (!user) {
      alert("Please login to book a room!");
      navigate("/login");
      return;
    }
    navigate(`/booking/${room.id}/${id}`);
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-gray-500">Loading hotel details...</p>
    </div>
  );

  if (!hotel) return (
    <div className="text-center mt-20 text-gray-400">
      Hotel not found.
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">

      {/* Hotel Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-700 rounded-2xl p-8 text-white mb-8">
        <h1 className="text-3xl font-bold">{hotel.name}</h1>
        <p className="mt-1 opacity-90">
          📍 {hotel.address}, {hotel.city}, {hotel.state}
        </p>
        <p className="mt-2 text-yellow-300">
          {"⭐".repeat(hotel.starRating)} {hotel.starRating} Star Hotel
        </p>
        <p className="mt-3 opacity-80 text-sm">{hotel.description}</p>
        <div className="mt-4 flex gap-4 text-sm">
          <span>📞 {hotel.phone}</span>
          <span>✉️ {hotel.email}</span>
        </div>
      </div>

      {/* Available Rooms */}
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Available Rooms ({rooms.length})
      </h2>

      {rooms.length === 0 ? (
        <div className="text-center py-10 text-gray-400">
          No rooms available at this time.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">
                    Room {room.roomNumber}
                  </h3>
                  <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                    {room.roomType}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-blue-600 font-bold text-xl">
                    ₹{room.pricePerNight}
                  </p>
                  <p className="text-gray-400 text-xs">per night</p>
                </div>
              </div>

              <div className="mt-3 text-sm text-gray-500 space-y-1">
                <p>👥 Max {room.maxOccupancy} guests</p>
                <p>✨ {room.amenities}</p>
                {room.description && <p>📝 {room.description}</p>}
              </div>

              <button
                onClick={() => handleBookRoom(room)}
                className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Book This Room
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default HotelDetailPage;
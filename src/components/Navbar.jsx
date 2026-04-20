import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link to="/hotels" className="text-xl font-bold tracking-wide">
        🏨 HotelBook
      </Link>

      <div className="flex gap-6 items-center text-sm font-medium">
        <Link to="/hotels" className="hover:text-blue-200 transition">
          Hotels
        </Link>

        {user ? (
          <>
            <Link to="/my-bookings" className="hover:text-blue-200 transition">
              My Bookings
            </Link>

            {/* ✅ Show Admin link only for ADMIN or HOTEL_MANAGER */}
            {(user.role === "ADMIN" || user.role === "HOTEL_MANAGER") && (
              <Link to="/admin" className="bg-yellow-400 text-blue-900 px-3 py-1 rounded hover:bg-yellow-300 transition font-bold">
                🛠️ Admin
              </Link>
            )}

            <span className="text-blue-200">Hi, {user.firstName}!</span>
            <button
              onClick={handleLogout}
              className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-blue-100 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-blue-200 transition">
              Login
            </Link>
            <Link
              to="/register"
              className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-blue-100 transition"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import HotelsPage from "./pages/HotelsPage";
import HotelDetailPage from "./pages/HotelDetailPage";
import BookingPage from "./pages/BookingPage";
import PaymentPage from "./pages/PaymentPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import AdminPage from "./pages/AdminPage";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/"              element={<Navigate to="/hotels" />} />
            <Route path="/register"      element={<RegisterPage />} />
            <Route path="/login"         element={<LoginPage />} />
            <Route path="/hotels"        element={<HotelsPage />} />
            <Route path="/hotels/:id"    element={<HotelDetailPage />} />
            <Route path="/booking/:roomId/:hotelId" element={<BookingPage />} />
            <Route path="/payment/:bookingId/:amount" element={<PaymentPage />} />
            <Route path="/my-bookings"   element={<MyBookingsPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
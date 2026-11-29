import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar({
  hospitalName = "MedikaCare",
  onBookAppointment,
}) {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo & Brand */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
            +
          </div>
          <span className="text-xl font-bold text-gray-800">
            {hospitalName}
          </span>
        </Link>

        {/* Menu Navigasi */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-blue-600 transition">
            Beranda
          </Link>
          <a href="/#direktori" className="hover:text-blue-600 transition">
            Direktori Pasien
          </a>
          <a href="/#layanan" className="hover:text-blue-600 transition">
            Layanan
          </a>
        </div>

        {/* Tombol Auth & Janji Temu */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-gray-600 hidden sm:inline">
                Halo, <strong>{user?.firstName || "Staf"}</strong>
              </span>
              {onBookAppointment && (
                <button
                  onClick={onBookAppointment}
                  className="hidden sm:inline-block bg-blue-50 hover:bg-blue-100 text-blue-600 text-sm font-medium px-3 py-2 rounded-lg transition"
                >
                  Buat Janji
                </button>
              )}
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
              >
                Keluar
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="text-sm font-medium text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg transition"
              >
                Masuk
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
              >
                Daftar
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

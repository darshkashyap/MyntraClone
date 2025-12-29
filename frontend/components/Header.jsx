import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/30 shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        
        <h1 className="text-xl font-bold text-gray-900">
          Myntraclone
        </h1>

        <nav className="flex items-center gap-6">
          <Link
            className="font-medium hover:opacity-70 transition-opacity"
            to="/"
          >
            Home
          </Link>

          {token && (
            <Link
              className="font-medium hover:opacity-70 transition-opacity"
              to="/items"
            >
              Items
            </Link>
          )}

          {!token ? (
            <>
              <Link
                className="font-medium hover:opacity-70 transition-opacity"
                to="/login"
              >
                Login
              </Link>

              <Link
                className="bg-pink-400 font-medium px-4 py-2 rounded-md hover:bg-pink-500 transition-colors shadow-md"
                to="/signup"
              >
                Signup
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-400 font-medium px-4 py-2 rounded-md hover:bg-red-500 transition-colors shadow-md text-white"
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

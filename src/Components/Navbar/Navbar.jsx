import { faMoon, faSun } from "@fortawesome/free-regular-svg-icons";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContext, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { ThemeContext } from "../../Context/ThemeContext";
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const { user, isLoggedIn, isEmployer, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"}`;

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to={"/"} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">JP</span>
            </div>
            <span className="hidden md:block font-semibold text-gray-900 dark:text-white">
              Job Portal
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            {isLoggedIn && (
              <>
                <NavLink to={"/jobs"} className={navClass}>
                  Browse Jobs
                </NavLink>
                <NavLink to={"/dashboard"} className={navClass}>
                  Dashboard
                </NavLink>
              </>
            )}
            {isEmployer && (
              <NavLink to="/jobs/create" className={navClass}>
                Post a Job
              </NavLink>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDark ? (
                <FontAwesomeIcon icon={faSun} />
              ) : (
                <FontAwesomeIcon icon={faMoon} />
              )}
            </button>
            {isLoggedIn ? (
              <>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                    <span className="text-xs font-medium text-blue-700 dark:text-blue-300">
                      {user.avatar}
                    </span>
                  </div>
                  <button
                    className="inline-block py-2 px-4 text-sm text-white font-medium bg-red-500 hover:bg-red-400 hover:cursor-pointer transition-all rounded-lg"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <Link
                    to="/login"
                    className="hidden md:inline-block py-2 px-4 text-sm font-medium text-blue-600 hover:text-blue-700 dark:hover:text-blue-400 bg-gray-200 dark:bg-gray-800  border rounded-lg transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="inline-block py-2 px-4 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-500 transition-colors"
                  >
                    Register
                  </Link>
                </div>
              </>
            )}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 transition-colors cursor-pointer"
            >
              {menuOpen ? (
                <FontAwesomeIcon icon={faXmark} />
              ) : (
                <FontAwesomeIcon icon={faBars} />
              )}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="flex flex-col md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-4 py-3 space-y-2">
            {isLoggedIn && (
              <>
                <NavLink
                  to={"/jobs"}
                  className={navClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Browse Jobs
                </NavLink>
                <NavLink
                  to={"/dashboard"}
                  className={navClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Dashbaord
                </NavLink>
              </>
            )}
            {isEmployer && (
              <NavLink to="/jobs/create" className={navClass}>
                Post A Job
              </NavLink>
            )}
          </div>
        )}
      </nav>
    </>
  );
}

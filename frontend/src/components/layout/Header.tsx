// src/components/layout/Header.tsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, User, LogOut } from "lucide-react";

interface HeaderProps {
  userRole?: "passenger" | "operator" | "admin";
  userName?: string;
}

const Header: React.FC<HeaderProps> = ({ userRole, userName }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getRoleBasedLinks = () => {
    switch (userRole) {
      case "passenger":
        return [
          { name: "Home", path: "/" },
          { name: "Book Tickets", path: "/search" },
          { name: "My Bookings", path: "/bookings" },
          { name: "Profile", path: "/profile" },
        ];
      case "operator":
        return [
          { name: "Dashboard", path: "/operator" },
          { name: "Manage Buses", path: "/operator/buses" },
          { name: "Schedule Trips", path: "/operator/trips" },
          { name: "Bookings", path: "/operator/bookings" },
          { name: "Reports", path: "/operator/reports" },
        ];
      case "admin":
        return [
          { name: "Dashboard", path: "/admin" },
          { name: "Users", path: "/admin/users" },
          { name: "Analytics", path: "/admin/analytics" },
          { name: "Routes", path: "/admin/routes" },
          { name: "Financials", path: "/admin/financials" },
        ];
      default:
        return [
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
          { name: "Contact", path: "/contact" },
        ];
    }
  };

  const links = getRoleBasedLinks();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section - Like your TOURIX BIG TRANSFER */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <NavLink to="/" className="flex items-center">
                <div className="text-2xl font-bold text-blue-700">SUPREME</div>
                <div className="ml-1 text-lg font-semibold text-gray-800">
                  TRAVELS
                </div>
              </NavLink>
            </div>
          </div>

          {/* Desktop Navigation - Like your sample menu */}
          <nav className="hidden md:flex space-x-8">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-2 text-sm font-medium rounded-md ${
                    isActive
                      ? "text-blue-700 bg-blue-50"
                      : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* User Section */}
          <div className="flex items-center space-x-4">
            {userName ? (
              <>
                <div className="hidden md:flex items-center space-x-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-sm">
                    <div className="font-medium text-gray-700">{userName}</div>
                    <div className="text-xs text-gray-500 capitalize">
                      {userRole}
                    </div>
                  </div>
                </div>
                <button className="p-2 text-gray-600 hover:text-red-600">
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <div className="flex space-x-2">
                <NavLink
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
                >
                  Register
                </NavLink>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {links.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

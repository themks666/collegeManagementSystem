import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { School, Home, Users, Bell, LogIn, User, Menu, X } from 'lucide-react';

const Navbar = () => {
  // Mock authentication state - replace with your actual auth state logic later
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Active link styling
  const activeLinkClass = "flex items-center gap-2 text-emerald-600 font-semibold border-b-2 border-emerald-600 px-1 py-2 transition-all";
  const normalLinkClass = "flex items-center gap-2 text-gray-600 hover:text-emerald-600 px-1 py-2 transition-all font-medium";

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* COLUMN 1: LOGO */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2 text-emerald-700 font-bold text-xl">
              <School className="h-7 w-7 text-emerald-600" />
              <span className="hidden sm:block tracking-tight">EduManage</span>
            </Link>
          </div>

          {/* COLUMN 2: MIDDLE NAVIGATION (Desktop) */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/" className={({ isActive }: {isActive: boolean}) => isActive ? activeLinkClass : normalLinkClass}>
              <Home className="w-4 h-4" />
              <span>Home</span>
            </NavLink>
            <NavLink to="/students" className={({ isActive }: {isActive: boolean}) => isActive ? activeLinkClass : normalLinkClass}>
              <Users className="w-4 h-4" />
              <span>Students</span>
            </NavLink>
            <NavLink to="/notifications" className={({ isActive }: {isActive: boolean}) => isActive ? activeLinkClass : normalLinkClass}>
              <div className="relative">
                <Bell className="w-4 h-4" />
                {/* Notification indicator dot */}
                <span className="absolute -top-1 -right-1 bg-emerald-500 w-2 h-2 rounded-full"></span>
              </div>
              <span>Notifications</span>
            </NavLink>
          </div>

          {/* COLUMN 3: USER AUTHENTICATION (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn ? (
              <div className="flex items-center gap-4">
                <Link to="/profile" className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-semibold">
                    <User className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">Profile</span>
                </Link>
                <button 
                  onClick={() => setIsLoggedIn(false)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition duration-200"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsLoggedIn(true)} // Just toggling for demonstration
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition duration-200 shadow-sm"
              >
                <LogIn className="w-4 h-4" />
                Login
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-600 hover:text-emerald-600 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE MENU (Dropdown) */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-gray-50 border-t border-gray-200 px-4 pt-2 pb-4 space-y-3 shadow-inner">
          <NavLink 
            to="/" 
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 p-2 rounded-md font-medium"
          >
            <Home className="w-5 h-5" /> Home
          </NavLink>
          <NavLink 
            to="/students" 
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 p-2 rounded-md font-medium"
          >
            <Users className="w-5 h-5" /> Students
          </NavLink>
          <NavLink 
            to="/notifications" 
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 p-2 rounded-md font-medium"
          >
            <Bell className="w-5 h-5" /> Notifications
          </NavLink>
          <hr className="border-gray-200 my-2" />
          <div className="pt-1">
            {isLoggedIn ? (
              <button 
                onClick={() => { setIsLoggedIn(false); setMobileMenuOpen(false); }}
                className="w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-md font-medium"
              >
                Logout
              </button>
            ) : (
              <button 
                onClick={() => { setIsLoggedIn(true); setMobileMenuOpen(false); }}
                className="w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-md font-medium flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" /> Login
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
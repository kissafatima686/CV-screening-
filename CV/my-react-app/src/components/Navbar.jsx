


import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ isAuthenticated, userRole, userName, onLogout }) {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close dropdown on route change (after login redirect)
  useEffect(() => {
    setIsUserMenuOpen(false);
  }, [isAuthenticated]);

  const handleLogout = () => {
    setIsUserMenuOpen(false);
    onLogout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 py-3 max-w-7xl">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center transform group-hover:scale-105 transition">
              <span className="text-2xl">🤖</span>
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                AI CV Screener
              </span>
              <span className="hidden md:inline text-xs text-gray-500 ml-1">v1.0</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-700 hover:text-purple-600 font-medium transition">Home</Link>
            
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="text-gray-700 hover:text-purple-600 font-medium transition">Login</Link>
                <Link to="/register" className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-5 py-2 rounded-full hover:shadow-lg transition transform hover:scale-105">
                  Register
                </Link>
              </>
            ) : (
              <>
                {userRole === 'user' && (
                  <div className="flex gap-4">
                    <Link to="/jobs" className="text-gray-700 hover:text-purple-600">Browse Jobs</Link>
                    <Link to="/my-applications" className="text-gray-700 hover:text-purple-600">My Applications</Link>
                  </div>
                )}
                
                {userRole === 'admin' && (
                  <div className="flex gap-4">
                    <Link to="/admin/manage-jobs" className="text-gray-700 hover:text-purple-600">Manage Jobs</Link>
                    <Link to="/admin/analytics" className="text-gray-700 hover:text-purple-600">Analytics</Link>
                  </div>
                )}
                
                {/* User Menu Dropdown */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setIsUserMenuOpen(prev => !prev)}
                    className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200 transition"
                  >
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {userName?.charAt(0) || 'U'}
                    </div>
                    <span className="font-medium text-gray-700">{userName}</span>
                    <svg className={`w-4 h-4 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 z-50">
                      <Link
                        to={userRole === 'admin' ? '/admin/dashboard' : '/user/dashboard'}
                        className="block px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        Dashboard
                      </Link>
                      <Link
                        to="/profile"
                        className="block px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        Profile Settings
                      </Link>
                      <hr className="my-1" />
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 rounded-lg hover:bg-gray-100">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t space-y-3">
            <Link to="/" className="block py-2 text-gray-700 hover:text-purple-600" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="block py-2 text-gray-700 hover:text-purple-600" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
                <Link to="/register" className="block py-2 text-purple-600 font-semibold" onClick={() => setIsMobileMenuOpen(false)}>Register</Link>
              </>
            ) : (
              <>
                {userRole === 'user' && (
                  <>
                    <Link to="/jobs" className="block py-2 text-gray-700 hover:text-purple-600" onClick={() => setIsMobileMenuOpen(false)}>Browse Jobs</Link>
                    <Link to="/my-applications" className="block py-2 text-gray-700 hover:text-purple-600" onClick={() => setIsMobileMenuOpen(false)}>My Applications</Link>
                  </>
                )}
                {userRole === 'admin' && (
                  <>
                    <Link to="/admin/manage-jobs" className="block py-2 text-gray-700 hover:text-purple-600" onClick={() => setIsMobileMenuOpen(false)}>Manage Jobs</Link>
                    <Link to="/admin/analytics" className="block py-2 text-gray-700 hover:text-purple-600" onClick={() => setIsMobileMenuOpen(false)}>Analytics</Link>
                  </>
                )}
                <Link to="/profile" className="block py-2 text-gray-700 hover:text-purple-600" onClick={() => setIsMobileMenuOpen(false)}>Profile</Link>
                <Link to={userRole === 'admin' ? '/admin/dashboard' : '/user/dashboard'} className="block py-2 text-gray-700 hover:text-purple-600" onClick={() => setIsMobileMenuOpen(false)}>Dashboard</Link>
                <button onClick={handleLogout} className="block w-full text-left py-2 text-red-600">Logout</button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
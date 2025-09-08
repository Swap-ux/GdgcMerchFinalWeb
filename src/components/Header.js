import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import "./Header.css";

function Header() {
  const { collectionItems, shoppingBag, isScrolled, userName, logout } =
    useContext(AppContext);
  const [isOpen, setIsOpen] = useState(false); // mobile menu
  const [isDropdownOpen, setDropdownOpen] = useState(false); // profile dropdown
  const navigate = useNavigate();
  const profileRef = useRef(null);

  // Handle login click
  function handleLoginClick() {
    navigate("/login");
  }

  // Handle logout
  function handleLogout() {
    logout();
    setDropdownOpen(false);
    navigate("/");
  }

  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [profileRef]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white py-3 px-4 md:px-6 min-h-[75px] tracking-wide transition-all duration-300 ${
        isScrolled ? "shadow-md" : "border-b border-gray-300"
      }`}
    >
      <div className="flex max-w-screen-xl mx-auto w-full items-center justify-between navbar-content">
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/images/gdgc-logo.png"
            alt="GDGC"
            className="w-8 h-8 md:w-10 md:h-10"
          />
          <span className="font-bold text-lg md:text-xl">
            <span className="text-red-500">G</span>
            <span className="text-blue-500">D</span>
            <span className="text-green-500">G</span>
            <span className="text-yellow-500">C</span> NIT Silchar
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {!userName ? (
            <button
              className="text-sm font-medium hover:text-blue-600 transition-colors"
              onClick={handleLoginClick}
            >
              Login
            </button>
          ) : (
            <div className="relative" ref={profileRef}>
              <div
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-200 cursor-pointer font-bold text-gray-700"
                onClick={() => setDropdownOpen(!isDropdownOpen)}
              >
                {userName.charAt(0).toUpperCase()}
              </div>
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg border">
                  <Link
                    to="/my-orders"
                    className="block px-4 py-2 text-sm hover:bg-gray-100"
                    onClick={() => setDropdownOpen(false)}
                  >
                    My Orders
                  </Link>
                  <button
                    className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Icons */}
          <div className="flex items-center gap-5 ml-2">
            {/* Wishlist */}
            <Link to="/collection" className="relative cursor-pointer group">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 fill-black group-hover:fill-red-500 transition-colors"
                viewBox="0 0 64 64"
              >
                <path d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z" />
              </svg>
              {collectionItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {collectionItems.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/shopping-bag" className="relative cursor-pointer group">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24px"
                height="24px"
                className="fill-black group-hover:fill-blue-600 transition-colors"
                viewBox="0 0 512 512"
              >
                <path d="M164.96 300.004h.024c.02 0 .04-.004.059-.004H437a15.003 15.003 0 0 0 14.422-10.879l60-210a15.003 15.003 0 0 0-2.445-13.152A15.006 15.006 0 0 0 497 60H130.367l-10.722-48.254A15.003 15.003 0 0 0 105 0H15C6.715 0 0 6.715 0 15s6.715 15 15 15h77.969c1.898 8.55 51.312 230.918 54.156 243.71C131.184 280.64 120 296.536 120 315c0 24.812 20.188 45 45 45h272c8.285 0 15-6.715 15-15s-6.715-15-15-15H165c-8.27 0-15-6.73-15-15 0-8.258 6.707-14.977 14.96-14.996zM477.114 90l-51.43 180H177.032l-40-180zM150 405c0 24.813 20.188 45 45 45s45-20.188 45-45-20.188-45-45-45-45 20.188-45 45zm45-15c8.27 0 15 6.73 15 15s-6.73 15-15 15-15-6.73-15-15 6.73-15 15-15zm167 15c0 24.813 20.188 45 45 45s45-20.188 45-45-20.188-45-45-45-45 20.188-45 45zm45-15c8.27 0 15 6.73 15 15s-6.73 15-15 15-15-6.73-15-15 6.73-15 15-15zm0 0" />
              </svg>
              {shoppingBag.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {shoppingBag.length}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-100 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden bg-white overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-screen opacity-100 py-4" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-4 px-6 border-t border-gray-200 pt-4">
          {!userName ? (
            <button
              className="w-full text-base font-medium hover:text-blue-600 transition-colors py-3 px-4 rounded-md hover:bg-gray-50 text-left"
              onClick={handleLoginClick}
            >
              Login
            </button>
          ) : (
            <>
              <Link
                to="/my-orders"
                className="w-full text-base font-medium hover:text-blue-600 transition-colors py-3 px-4 rounded-md hover:bg-gray-50 text-left"
                onClick={() => setIsOpen(false)}
              >
                My Orders
              </Link>
              <button
                className="w-full text-base font-medium text-red-500 hover:text-red-600 transition-colors py-3 px-4 rounded-md hover:bg-gray-50 text-left"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}

          {/* Wishlist */}
          <Link
            to="/collection"
            className="flex items-center gap-3 py-2 px-4 cursor-pointer hover:bg-gray-50 rounded-md transition"
            onClick={() => setIsOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 fill-black group-hover:fill-red-500 transition-colors"
              viewBox="0 0 64 64"
            >
              <path d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z" />
            </svg>
            <span className="text-sm font-medium">Wishlist</span>
            {collectionItems.length > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                {collectionItems.length}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/shopping-bag"
            className="flex items-center gap-3 py-2 px-4 cursor-pointer hover:bg-gray-50 rounded-md transition"
            onClick={() => setIsOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24px"
              height="24px"
              className="fill-black group-hover:fill-blue-600 transition-colors"
              viewBox="0 0 512 512"
            >
              <path d="M164.96 300.004h.024c.02 0 .04-.004.059-.004H437a15.003 15.003 0 0 0 14.422-10.879l60-210a15.003 15.003 0 0 0-2.445-13.152A15.006 15.006 0 0 0 497 60H130.367l-10.722-48.254A15.003 15.003 0 0 0 105 0H15C6.715 0 0 6.715 0 15s6.715 15 15 15h77.969c1.898 8.55 51.312 230.918 54.156 243.71C131.184 280.64 120 296.536 120 315c0 24.812 20.188 45 45 45h272c8.285 0 15-6.715 15-15s-6.715-15-15-15H165c-8.27 0-15-6.73-15-15 0-8.258 6.707-14.977 14.96-14.996zM477.114 90l-51.43 180H177.032l-40-180zM150 405c0 24.813 20.188 45 45 45s45-20.188 45-45-20.188-45-45-45-45 20.188-45 45zm45-15c8.27 0 15 6.73 15 15s-6.73 15-15 15-15-6.73-15-15 6.73-15 15-15zm167 15c0 24.813 20.188 45 45 45s45-20.188 45-45-20.188-45-45-45-45 20.188-45 45zm45-15c8.27 0 15 6.73 15 15s-6.73 15-15 15-15-6.73-15-15 6.73-15 15-15zm0 0" />
            </svg>
            <span className="text-sm font-medium">Cart</span>
            {shoppingBag.length > 0 && (
              <span className="ml-auto bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                {shoppingBag.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;

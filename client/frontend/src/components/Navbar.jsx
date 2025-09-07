import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold">MyShop</h1>
          </div>

          {/* Menu Links */}
          <div className="hidden md:flex space-x-6">
            <a href="/" className="hover:text-gray-200 font-medium">
              Home
            </a>
            <a href="/products" className="hover:text-gray-200 font-medium">
              Products
            </a>
            <a href="/cart" className="hover:text-gray-200 font-medium">
              Cart
            </a>
            <a href="/orders" className="hover:text-gray-200 font-medium">
              Orders
            </a>
          </div>

          {/* Profile / User */}
          <div className="hidden md:flex items-center space-x-4">
            <span className="font-medium">Sabid</span>
            <button className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-100">
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button className="focus:outline-none">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import { Link } from "react-router-dom"; // Use react-router-dom for navigation

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          E-Shop
        </Link>
        <div className="flex space-x-4">
          <Link to="/" className="hover:text-gray-200">
            Home
          </Link>
          <Link to="/products" className="hover:text-gray-200">
            Products
          </Link>
          <Link to="/cart" className="hover:text-gray-200">
            Cart
          </Link>
          <Link to="/checkout" className="hover:text-gray-200">
            Checkout
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

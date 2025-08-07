import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-blue-600 text-white py-4 shadow-md">
      <nav className="container mx-auto flex justify-center space-x-6">
        <Link
          to="/"
          className="hover:text-gray-200 transition duration-200 font-semibold"
        >
          Home
        </Link>
        <Link
          to="/about"
          className="hover:text-gray-200 transition duration-200 font-semibold"
        >
          About
        </Link>
        <Link
          to="/contact"
          className="hover:text-gray-200 transition duration-200 font-semibold"
        >
          Contact
        </Link>
        <Link
          to="/login"
          className="hover:text-gray-200 transition duration-200 font-semibold"
        >
          Log in
        </Link>
      </nav>
    </header>
  );
};

export default Header;

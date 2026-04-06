import React from "react";
import { Link } from "react-router";
// import { Link } from "react-router-dom";

const Error = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        
        {/* 404 Text */}
        <h1 className="text-7xl md:text-9xl font-extrabold text-gray-800">
          404
        </h1>

        {/* Subtitle */}
        <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-gray-700">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="mt-2 text-gray-500 max-w-md mx-auto">
          Sorry, the page you are looking for doesn’t exist or has been moved.
        </p>

        {/* Button */}
        <div className="mt-6">
          <Link
            to="/"
            className="inline-block px-6 py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition duration-300 active:scale-95"
          >
            Go Back Home
          </Link>
        </div>

        {/* Extra decoration */}
        <div className="mt-10 text-gray-300 text-sm">
          © {new Date().getFullYear()} Easin Arafat
        </div>

      </div>
    </div>
  );
};

export default Error;
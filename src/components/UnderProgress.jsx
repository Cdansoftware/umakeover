import React from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";

const UnderProgress = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-pink-100 via-white to-pink-200 px-4">

      <div className="text-center bg-white shadow-xl rounded-3xl p-10 max-w-md w-full">

        {/* Animated Icon */}
        <div className="flex justify-center mb-6">
          <Loader2 className="w-12 h-12 text-pink-600 animate-spin" />
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Page Under Progress
        </h1>

        {/* Message */}
        <p className="text-gray-600 mb-6">
          We're currently working on this page.  
          It will be available very soon. Stay tuned!
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-block bg-pink-600 text-white px-6 py-2 rounded-lg hover:bg-pink-700 transition duration-300 shadow-md"
        >
          Back to Home
        </Link>

      </div>
    </div>
  );
};

export default UnderProgress;
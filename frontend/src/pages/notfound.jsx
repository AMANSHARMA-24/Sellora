import React from "react";
import { useNavigate } from "react-router-dom";

function Notfound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-200 via-purple-200 to-pink-100 px-4">

      {/* Big 404 */}
      <h1 className="text-7xl md:text-9xl font-extrabold text-black">
        404
      </h1>

      {/* Message */}
      <p className="mt-4 text-xl md:text-2xl font-semibold text-gray-700 text-center">
        Oops! Page not found 😢
      </p>

      <p className="mt-2 text-gray-500 text-center max-w-md">
        The page you are looking for doesn’t exist or has been moved.
      </p>

      {/* Button */}
      <button
        onClick={() => navigate("/")}
        className="mt-6 px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition"
      >
        Go Back Home
      </button>

    </div>
  );
}

export default Notfound;
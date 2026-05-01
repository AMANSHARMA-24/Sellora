import React, { useState, useMemo } from 'react'
import SelloraLogo from "../../assets/SelloraLogo.jpg";
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X } from 'lucide-react';
import axios from 'axios';
import { serverUrl } from '@/App';
import { toast } from 'sonner';

import { useSelector, useDispatch } from 'react-redux';
import { deleteUserData } from "../../redux/userSlice";
import { persistor } from "../../redux/store";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { userData } = useSelector((state) => state.user);

  // correct cart structure based on your screenshot
  const cartData = useSelector((state) => state.cart.cartData);

  const cartItems = cartData?.cartItems || [];

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/logout`,
        {},
        { withCredentials: true }
      );

      if (result.data.success === true) {
        dispatch(deleteUserData());
        persistor.purge();
        toast.success(result.data.message);
      }

    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  // cart count (quantity based)
  const cartCount = useMemo(() => {
    return cartItems.reduce((total, item) => {
      return total + (item.quantity || 0);
    }, 0);
  }, [cartItems]);

  return (
    <header className="flex justify-between items-center bg-gray-200 px-4 py-3">
      <div className='flex flex-row  items-center'>
        {/* Logo */}
      <img
        src={SelloraLogo}
        alt="Sellora"
        className="h-10 cursor-pointer mr-2"
        onClick={() => navigate("/")}
      />
      <p className='font-bold text-2xl text-gray-700'>Sellora</p>
      </div>
      
      {/* Desktop Menu */}
      <div className='hidden md:flex items-center gap-10'>

        <ul className='flex items-center text-gray-800 font-semibold gap-6'>

          <li><Link to="/">Home</Link></li>
          <li><Link to="/product">Product</Link></li>

          {userData?.role === "admin" && (
            <li>
              <button
                onClick={() => navigate("/dashboard/addproduct")}
                className="text-blue-600 font-semibold"
              >
                Dashboard
              </button>
            </li>
          )}

          {userData && (
            <li>
              <Link to="/profile">
                <span className='rounded-full w-10 h-10 p-2 px-3 bg-pink-400 text-white'>
                  {userData?.name.charAt(0).toUpperCase()}
                </span>
              </Link>
            </li>
          )}

          {userData ? (
            <li>
              <button
                className='bg-pink-400 rounded-full px-4 py-1 text-white'
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          ) : (
            <li>
              <button
                className='bg-pink-400 rounded-full px-4 py-1 text-white'
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            </li>
          )}

        </ul>

        {/* Cart */}
        <div
          className="relative cursor-pointer"
          onClick={() => navigate("/cart")}
        >
          <ShoppingCart className='text-gray-800' size={25} />
          <span className='absolute -top-2 -right-2 bg-pink-500 text-white text-xs px-1.5 rounded-full'>
            {cartCount}
          </span>
        </div>

      </div>

      {/* Mobile Top Right */}
      <div className="md:hidden flex items-center gap-4">

        {/* Cart */}
        <div
          className="relative cursor-pointer"
          onClick={() => navigate("/cart")}
        >
          <ShoppingCart className='text-gray-800' size={25} />
          <span className='absolute -top-2 -right-2 bg-pink-500 text-white text-xs px-1.5 rounded-full'>
            {cartCount}
          </span>
        </div>

        {/* Menu Button */}
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md md:hidden">

          <ul className="flex flex-col items-center gap-4 py-4 text-gray-800 font-semibold">

            <li onClick={() => setMenuOpen(false)}>
              <Link to="/">Home</Link>
            </li>

            <li onClick={() => setMenuOpen(false)}>
              <Link to="/product">Product</Link>
            </li>

            {userData?.role === "admin" && (
              <li>
                <button
                  onClick={() => navigate("/dashboard/addproduct")}
                  className="text-blue-600 font-semibold"
                >
                  Dashboard
                </button>
              </li>
            )}

            {userData && (
              <li onClick={() => setMenuOpen(false)}>
                <Link to="/profile">Profile</Link>
              </li>
            )}

            {userData ? (
              <li>
                <button
                  className='bg-pink-400 rounded-full px-4 py-1 text-white'
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                >
                  Logout
                </button>
              </li>
            ) : (
              <li>
                <button
                  className='bg-pink-400 rounded-full px-4 py-1 text-white'
                  onClick={() => navigate("/login")}
                >
                  Login
                </button>
              </li>
            )}

          </ul>
        </div>
      )}

    </header>
  )
}

export default Navbar;


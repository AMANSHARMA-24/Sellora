import React from "react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { setCartData } from "@/redux/cartSlice";
import { serverUrl } from "@/App";
import { Navigate, useNavigate } from "react-router-dom";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart.cartData);

  const items = cart?.cartItems || [];
  const total = cart?.totalPrice || 0;

  //  INCREASE
  const handleIncrease = async (productId) => {
    try {
      const res = await axios.post(
        `${serverUrl}/api/cart/update`,
        { productId, type: "inc" },
        { withCredentials: true }
      );

      dispatch(setCartData(res.data.cart));
    } catch (error) {
      console.log(error);
    }
  };

  //  DECREASE
  const handleDecrease = async (productId) => {
    try {
      const res = await axios.post(
        `${serverUrl}/api/cart/update`,
        { productId, type: "dec" },
        { withCredentials: true }
      );

      dispatch(setCartData(res.data.cart));
    } catch (error) {
      console.log(error);
    }
  };

  //  REMOVE ITEM
  const handleRemove = async (productId) => {
    try {
      const res = await axios.post(
        `${serverUrl}/api/cart/remove`,
        { productId },
        { withCredentials: true }
      );

      dispatch(setCartData(res.data.cart));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-3 sm:p-4 md:p-10">

      <h1 className="text-xl sm:text-2xl font-bold mb-6">
        🛒 Your Cart
      </h1>

      {items.length === 0 ? (
        <div className="text-center text-gray-500 mt-20">
          Your cart is empty
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT - ITEMS */}
          <div className="lg:col-span-2 space-y-4">

            {items.map((item) => (
              <div
                key={item._id}
                className="flex flex-col sm:flex-row sm:items-center gap-4 bg-white p-4 rounded-lg shadow"
              >
                {/* IMAGE */}
                <img
                  src={item?.product?.productImg?.[0]?.url}
                  alt={item?.product?.productName}
                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-md mx-auto sm:mx-0"
                />

                {/* DETAILS */}
                <div className="flex-1 text-center sm:text-left">
                  <h2 className="font-semibold text-base sm:text-lg">
                    {item?.product?.productName}
                  </h2>

                  <p className="text-gray-500 text-sm">
                    {item?.product?.brand}
                  </p>

                  <p className="text-pink-600 font-bold mt-1">
                    ₹{item?.price}
                  </p>
                </div>

                {/* ACTIONS */}
                <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-2">

                  {/* REMOVE */}
                  <button
                    onClick={() => handleRemove(item.product._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded text-sm"
                  >
                    Remove
                  </button>

                  {/* QUANTITY */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDecrease(item.product._id)}
                      className="px-2 py-1 bg-gray-200 rounded"
                    >
                      -
                    </button>

                    <span>{item?.quantity}</span>

                    <button
                      onClick={() => handleIncrease(item.product._id)}
                      className="px-2 py-1 bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>

                </div>
              </div>
            ))}

          </div>

          {/* RIGHT - SUMMARY */}
          <div className="bg-white p-5 sm:p-6 rounded-lg shadow h-fit">

            <h2 className="text-lg font-semibold mb-4">
              Order Summary
            </h2>

            <div className="flex justify-between mb-2">
              <span>Total Items</span>
              <span>{items.length}</span>
            </div>

            <div className="flex justify-between font-bold text-lg mt-4">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <button className="w-full mt-6 bg-pink-500 text-white py-2 rounded-md hover:bg-pink-600" 
            onClick={()=>navigate("/checkout")}>
              Checkout
            </button>

          </div>

        </div>
      )}
    </div>
  );
}

export default Cart;
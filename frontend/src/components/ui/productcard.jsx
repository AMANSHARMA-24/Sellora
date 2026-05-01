import React from "react";
import axios from "axios";
import { toast } from "sonner";
import { serverUrl } from "@/App";
import { useDispatch, useSelector } from "react-redux";
import { setCartData } from "@/redux/cartSlice";
import { useNavigate } from "react-router-dom";

function ProductCard({ item }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  //  getting current cart (optional use)
  const cart = useSelector((state) => state.cart.cartData);

  const handleAddToCart = async () => {
    try {
      const res = await axios.post(
        `${serverUrl}/api/cart/add`,
        {
          productId: item._id,
          quantity: 1,
        },
        {
          withCredentials: true,
        }
      );

      //  update redux cart slice
      dispatch(setCartData(res.data.cart)); 

      toast.success("Product added to cart");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to add to cart"
      );
    }
  };

  return (
    <div className="border rounded-lg shadow-md p-3 w-full sm:w-64 bg-white hover:shadow-lg transition" 
    onClick={()=>{navigate(`/single/${item._id}`)}}>

      <img
        src={item?.productImg?.[0]?.url}
        alt={item?.productName}
        className="w-full h-40 object-contain rounded-md"
      />

      <h2 className="mt-2 font-bold text-lg">
        {item?.productName}
      </h2>

      <p className="text-sm text-gray-600 line-clamp-2">
        {item?.productDesc}
      </p>

      <div className="mt-2 font-semibold text-pink-600">
        ₹{item?.productPrice}
      </div>

      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>{item?.brand}</span>
        <span>{item?.category}</span>
      </div>

      <button
        onClick={handleAddToCart}
        className="mt-3 w-full bg-pink-500 text-white py-2 rounded-md hover:bg-pink-600"
      >
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setCartData } from "@/redux/cartSlice";
import { toast } from "sonner";
import { serverUrl } from "@/App";



function SingleProduct() {
  const { itemId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  
  const { userData } = useSelector((state) => state.user);

  const [product, setProduct] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  //Add to Cart
  const handleAddToCart = async () => {
    try {
      const res = await axios.post(
        `${serverUrl}/api/cart/add`,
        {
          productId: itemId,
          quantity: 1,
        },
        { withCredentials: true }
      );

      dispatch(setCartData(res.data.cart));
      toast.success("Added to cart 🛒");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add");
    }
  };

  //Delete Product (Admin)
  const handleDeleteProduct = async () => {
    try {
      await axios.delete(
        `${serverUrl}/api/product/deleteproduct/${itemId}`,
        { withCredentials: true }
      );

      toast.success("Product deleted ✅");
      navigate("/"); 
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  // Update Product (Admin)
  const handleUpdateProduct = () => {
    navigate(`/update-product/${itemId}`);
  };

  //Fetch Product
  useEffect(() => {
    const fetchSingleProduct = async () => {
      try {
        const res = await axios.get(
          `${serverUrl}/api/product/single/${itemId}`
        );
        setProduct(res.data.product);
      } catch (error) {
        console.log(error);
      }
    };

    if (itemId) fetchSingleProduct();
  }, [itemId]);

  if (!product) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 flex flex-col md:flex-row gap-10">
      
      {/*LEFT SECTION */}
      <div className="flex flex-col md:flex-row gap-4">
        
        {/* Thumbnails */}
        <div className="flex md:flex-col gap-2">
          {product.productImg.map((img, index) => (
            <img
              key={index}
              src={img.url}
              alt="thumb"
              className={`w-16 h-16 object-cover rounded cursor-pointer border ${
                activeIndex === index ? "border-black" : "border-gray-300"
              }`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>

        {/* Main Image */}
        <div className="w-full md:w-[400px]">
          <img
            src={product.productImg[activeIndex]?.url}
            alt="main"
            className="w-full h-[300px] md:h-[400px] object-cover rounded-lg shadow"
          />
        </div>
      </div>

      {/*RIGHT SECTION */}
      <div className="flex-1 flex flex-col gap-4">
        
        <h1 className="text-2xl md:text-3xl font-semibold">
          {product.productName}
        </h1>

        <p className="text-gray-600">{product.productDesc}</p>

        <h2 className="text-2xl font-bold text-green-600">
          ₹ {product.productPrice}
        </h2>

        <div className="text-sm text-gray-500">
          <p>Brand: {product.brand}</p>
          <p>Category: {product.category}</p>
        </div>

        {/*Buttons */}
        <div className="flex gap-4 mt-4 flex-wrap">
          
          <button
            onClick={handleAddToCart}
            className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Add to Cart
          </button>


          {/*Admin Only Buttons */}
          {userData?.role === "admin" && (
            <>
              <button
                onClick={handleUpdateProduct}
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Update
              </button>

              <button
                onClick={handleDeleteProduct}
                className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;
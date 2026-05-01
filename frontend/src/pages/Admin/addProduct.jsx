import React, { useState } from "react";
import axios from "axios";

import { UploadCloud } from "lucide-react";
import { serverUrl } from "@/App";

function AddProduct() {
  const [productData, setProductData] = useState({
    productName: "",
    productDesc: "",
    productPrice: "",
    category: "",
    brand: "",
  });

  const [productImage, setProductImage] = useState([]);
  const [loading, setLoading] = useState(false);
 
  const handleImage = (e) => {
    setProductImage(e.target.files);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const formData = new FormData();

      Object.keys(productData).forEach((key) => {
        formData.append(key, productData[key]);
      });

      for (let i = 0; i < productImage.length; i++) {
        formData.append("files", productImage[i]);
      }

      await axios.post(`${serverUrl}/api/product/addproduct`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      alert("Product Added Successfully ");

    } catch (error) {
      console.log(error);
      alert("Error adding product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">

      
      <h2 className="text-2xl font-bold mb-4">Add Product</h2>

      <div className="bg-white rounded-2xl shadow-md p-6 max-w-3xl mx-auto">

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* INPUT ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <input
              type="text"
              name="productName"
              placeholder="Product Name"
              onChange={handleChange}
              className="bg-pink-100 px-3 py-2 rounded-full outline-none"
            />

            <input
              type="number"
              name="productPrice"
              placeholder="Price"
              onChange={handleChange}
              className="bg-pink-100 px-3 py-2 rounded-full outline-none"
            />

          </div>

          {/* DESCRIPTION */}
          <textarea
            name="productDesc"
            placeholder="Product Description"
            onChange={handleChange}
            className="bg-pink-100 px-4 py-3 rounded-2xl outline-none"
          />

          {/* CATEGORY + BRAND */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <input
              type="text"
              name="category"
              placeholder="Category"
              onChange={handleChange}
              className="bg-pink-100 px-3 py-2 rounded-full outline-none"
            />

            <input
              type="text"
              name="brand"
              placeholder="Brand"
              onChange={handleChange}
              className="bg-pink-100 px-3 py-2 rounded-full outline-none"
            />

          </div>

          {/* IMAGE UPLOAD */}
          {(productImage.length > 0)?
          <div className="flex flex-col sm:flex-row h-[90px] justify-between items-center pr-3 gap-3">
            <h1 className=" text-2xl text-pink-400">Image Uplaoded</h1>
            <div className="bg-red-500 text-white h-8 w-20 pl-4 pt-1 rounded-2xl " onClick={()=>(setProductImage([]))}>
                Reset
            </div>
            </div>:
          <label className="border-2 border-dashed border-pink-300 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-pink-50 transition">

            <UploadCloud className="w-8 h-8 text-pink-400 mb-2" />

            <p className="text-gray-500 text-sm">
              Click to upload product images
            </p>

            <input
              type="file"
              multiple
              onChange={handleImage}
              className="hidden"
            />
          </label>}
          

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="bg-pink-500 text-white py-3 rounded-full hover:bg-pink-600 transition flex justify-center items-center"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              "Add Product"
            )}
          </button>

        </form>
      </div>
    </div>
  );
}

export default AddProduct;
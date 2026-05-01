import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { serverUrl } from '@/App'

function UpdateProduct() {
  const { itemId } = useParams();

  const [option, setOption] = useState("updatedata");
  const [loading, setLoading] = useState(false);

  const [productData, setProductData] = useState({
    productName: "",
    productDesc: "",
    productPrice: "",
    category: "",
    brand: "",
  });

  const [productImages, setProductImages] = useState([]);
  const [newImages, setNewImages] = useState([]);

  //  Fetch Product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `${serverUrl}/api/product/single/${itemId}`
        );

        const data = res.data.product;

        setProductData({
          productName: data.productName,
          productDesc: data.productDesc,
          productPrice: data.productPrice,
          category: data.category,
          brand: data.brand,
        });

        setProductImages(data.productImg);

      } catch (error) {
        console.log(error);
      }
    };

    if (itemId) fetchProduct();
  }, [itemId]);

  // Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update Product Data
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axios.put(
        `${serverUrl}/api/product/updateproductdata/${itemId}`,
        productData,
        { withCredentials: true }
      );

      alert("Product Updated ✅");

    } catch (error) {
      console.log(error);
      alert("Update failed ❌");
    } finally {
      setLoading(false);
    }
  };

  // Select new images
  const handleNewImages = (e) => {
    setNewImages(e.target.files);
  };

  //Upload new images
  const handleImageUpload = async () => {
    try {
      if (newImages.length === 0) return alert("Select images first");

      setLoading(true);

      const formData = new FormData();

      for (let i = 0; i < newImages.length; i++) {
        formData.append("files", newImages[i]);
      }

      const res = await axios.put(
        `${serverUrl}/api/product/updateproductimg/${itemId}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      );
      setProductImages(res.data.product.productImg);
      setNewImages([]);

      alert("Images Uploaded ✅");

    } catch (error) {
      console.log(error);
      alert("Upload failed ❌");
    } finally {
      setLoading(false);
    }
  };

  // Delete image
  const handleImageDelete = async (public_id) => {
    try {
      const flag = window.confirm("Delete This Image");
      if (!flag) return;

      setLoading(true);

      await axios.put(
        `${serverUrl}/api/product/deleteproductimg/${itemId}`,
        { public_id },
        { withCredentials: true }
      );

      setProductImages((prev) =>
        prev.filter((img) => img.public_id !== public_id)
      );

      alert("Image Deleted ✅");

    } catch (error) {
      console.log(error);
      alert("Delete failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>

      {/* Tabs */}
      <div className='flex flex-col sm:flex-row items-center justify-center gap-5 pt-3 mb-10 mt-4'>

        <div
          className={option === "updatedata" ? 'text-3xl text-pink-500 cursor-pointer' : 'text-2xl text-black cursor-pointer'}
          onClick={() => setOption("updatedata")}
        >
          Update Data
        </div>

        <div
          className={option === "updateimage" ? 'text-3xl text-pink-500 cursor-pointer' : 'text-2xl text-black cursor-pointer'}
          onClick={() => setOption("updateimage")}
        >
          Update Image
        </div>
      </div>

      {/*  UPDATE DATA */}
      {option === "updatedata" && (
        <div className="bg-white rounded-2xl shadow-md p-6 max-w-3xl mx-auto">

          <form onSubmit={handleUpdate} className="flex flex-col gap-4">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="productName"
                value={productData.productName}
                onChange={handleChange}
                placeholder="Product Name"
                className="bg-pink-100 px-3 py-2 rounded-full outline-none"
              />

              <input
                type="number"
                name="productPrice"
                value={productData.productPrice}
                onChange={handleChange}
                placeholder="Price"
                className="bg-pink-100 px-3 py-2 rounded-full outline-none"
              />
            </div>

            <textarea
              name="productDesc"
              value={productData.productDesc}
              onChange={handleChange}
              placeholder="Product Description"
              className="bg-pink-100 px-4 py-3 rounded-2xl outline-none"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="category"
                value={productData.category}
                onChange={handleChange}
                placeholder="Category"
                className="bg-pink-100 px-3 py-2 rounded-full outline-none"
              />

              <input
                type="text"
                name="brand"
                value={productData.brand}
                onChange={handleChange}
                placeholder="Brand"
                className="bg-pink-100 px-3 py-2 rounded-full outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-pink-500 text-white py-3 rounded-full"
            >
              {loading ? "Updating..." : "Update Product"}
            </button>

          </form>
        </div>
      )}

      {/*  UPDATE IMAGE */}
      {option === "updateimage" && (
        <div className='flex flex-col items-center gap-5'>

          {/*  Upload Section */}
          <div className="border-2 border-dashed p-5 rounded-xl text-center">
            <p className="mb-2">Upload New Images</p>

            <input type="file" multiple onChange={handleNewImages} />

            <button
              onClick={handleImageUpload}
              className="bg-green-500 text-white px-4 py-2 mt-2 rounded"
            >
              Upload
            </button>
          </div>

          {/*  Existing Images */}
          <div>
            <p className='mb-2'>Click on image to delete</p>

            <div className="flex flex-wrap gap-3">
              {productImages?.length > 0 ? (
                productImages.map((img, index) => (
                  <img
                    key={index}
                    src={img.url}
                    alt="product"
                    className="w-24 h-24 object-cover cursor-pointer border"
                    onClick={() => handleImageDelete(img.public_id)}
                  />
                ))
              ) : (
                <div>No Images</div>
              )}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

export default UpdateProduct;
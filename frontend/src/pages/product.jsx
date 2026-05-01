import ProductFilter from '@/components/ui/productfilter';
import React, { useEffect, useState } from 'react';
import { Search } from "lucide-react";
import { serverUrl } from "../App.jsx";
import axios from 'axios';
import ProductCard from '@/components/ui/productcard.jsx';
import { useDispatch } from 'react-redux';
import { setProductData } from '@/redux/productSlice.js';

function Product() {

  const [openfilter, setOpenFilter] = useState(false);
  const [sortBy, setSortBy] = useState("");
  const [allProducts, setAllproducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState(["All"]);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [price, setPrice] = useState(null);

  const [searchText, setSearchText] = useState("");
  const [searchedProducts, setSearchedProducts] = useState([]);

  const dispatch = useDispatch();

  const getAllProduct = async () => {
    try {
      setLoading(true);

      const result = await axios.get(
        `${serverUrl}/api/product/getallproducts`,
        { withCredentials: true }
      );

      if (result.data.success) {
        setAllproducts(result.data.products);
        dispatch(setProductData(result.data.products));
      }

    } catch (error) {
      console.log("API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllProduct();
  }, []);

  useEffect(() => {
    if (!searchText.trim()) {
      setSearchedProducts(allProducts);
      return;
    }

    const filtered = allProducts.filter((item) => {
      const nameMatch = item.productName
        ?.toLowerCase()
        .includes(searchText.toLowerCase());

      const categoryMatch = item.category
        ?.toLowerCase()
        .includes(searchText.toLowerCase());

      const brandMatch = item.brand
        ?.toLowerCase()
        .includes(searchText.toLowerCase());

      return nameMatch || categoryMatch || brandMatch;
    });

    setSearchedProducts(filtered);
  }, [searchText, allProducts]);

  const baseProducts =
    searchedProducts.length || searchText
      ? searchedProducts
      : allProducts;

  const filteredProducts = baseProducts.filter(item => {

    const categoryMatch =
      selectedCategory.includes("All") ||
      selectedCategory.includes(item.category);

    const brandMatch =
      selectedBrand === "All" ||
      selectedBrand === "" ||
      item.brand === selectedBrand;

    return categoryMatch && brandMatch;
  });

  let finalProducts = filteredProducts;

  if (price !== null && price !== "All") {
    finalProducts = filteredProducts.filter((item) =>
      item.productPrice <= Number(price)
    );
  }

  if (sortBy === "lowtohigh") {
    finalProducts = [...finalProducts].sort(
      (a, b) => a.productPrice - b.productPrice
    );
  } else if (sortBy === "hightolow") {
    finalProducts = [...finalProducts].sort(
      (a, b) => b.productPrice - a.productPrice
    );
  }

  return (
    <div>

      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3'>

        <button
          className='cursor-pointer font-bold'
          onClick={() => setOpenFilter(prev => !prev)}
        >
          {openfilter ? "Close" : "Filter"}
        </button>

        <div className='flex items-center bg-pink-100 px-3 py-2 rounded-full w-full sm:w-[400px]'>
          <Search className='w-5 h-5 text-pink-400' />
          <input
            type="text"
            placeholder='Search Items...'
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className='bg-transparent ml-2 outline-none w-full'
          />
        </div>

        <select
          onChange={(e) => setSortBy(e.target.value)}
          className='border-0 h-8 bg-white text-gray-700 rounded-2xl'
        >
          <option value="">sort by price</option>
          <option value="lowtohigh">low to high</option>
          <option value="hightolow">high to low</option>
        </select>

      </div>

      <div className='flex'>

        {openfilter && (
          <ProductFilter
            allProduct={allProducts}
            setSelectedCategory={setSelectedCategory}
            setSelectedBrand={setSelectedBrand}
            selectedBrand={selectedBrand}
            selectedCategory={selectedCategory}
            price={price}
            setPrice={setPrice}
            openfilter={openfilter}
            setOpenFilter={setOpenFilter}
          />
        )}

        <div className='flex-1'>

          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-6'>

            {loading ? (
              <div className="col-span-full flex justify-center items-center py-20">
                <div className="w-10 h-10 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              finalProducts.map((item) => (
                <ProductCard key={item._id} item={item} />
              ))
            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Product;


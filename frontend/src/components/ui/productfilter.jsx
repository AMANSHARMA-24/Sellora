import React, { useMemo } from 'react'

function ProductFilter({
  allProduct,
  setSelectedBrand,
  setSelectedCategory,
  selectedCategory,
  selectedBrand,
  price,
  setPrice,
  setOpenFilter,
  openfilter
}) {

  const uniqueCategory = useMemo(() => {
    let category = allProduct.map(item => item?.category)
    return ["All", ...new Set(category)]
  }, [allProduct])

  const uniqueBrands = useMemo(() => {
    let filteredProducts = selectedCategory.includes("All")
      ? allProduct
      : allProduct.filter(item =>
          selectedCategory.includes(item?.category)
        )

    let brand = filteredProducts.map(item => item?.brand)
    return [...new Set(brand)]
  }, [allProduct, selectedCategory])

  return (
    <div className='fixed top-20 left-0 w-72 backdrop-blur-xl bg-white/60 border border-pink-200 shadow-xl rounded-tr-3xl rounded-br-3xl p-5 transition-all duration-300'>

      {/* HEADER */}
      <div className='flex justify-between items-center mb-4'>
        <h1 className='font-bold text-lg'>Filters</h1>
        <button
          onClick={() => setOpenFilter(false)}
          className='text-sm px-3 py-1 rounded-full bg-pink-500 text-white hover:bg-pink-600 transition'
        >
          ✕
        </button>
      </div>

      {/* CATEGORY */}
      <div>
        <h2 className='font-semibold mb-2 text-gray-700'>Category</h2>

        <div className='flex flex-col gap-2 max-h-40 overflow-y-auto pr-1'>
          {uniqueCategory.map((cat, i) => (
            <label
              key={i}
              className='flex items-center gap-2 cursor-pointer hover:bg-pink-100 px-2 py-1 rounded-md transition'
            >
              <input
                type="checkbox"
                checked={selectedCategory.includes(cat)}
                onChange={() => {
                  if (cat === "All") {
                    setSelectedCategory(["All"])
                  } else {
                    setSelectedCategory(prev => {
                      const withoutAll = prev.filter(c => c !== "All")  //withoitAll mai agar ALL tha to vo hat gaya 

                      return prev.includes(cat)   //agar phele se withoutAll mai vo cat hai aur dobara us pr click hua to mai
                      //usse filter out krke return kruga vrna , agar nahi hai to mai usmai ye cat daal kr withoutAll return kruga  
                        ? withoutAll.filter(c => c !== cat)  
                        : [...withoutAll, cat]
                    })
                  }
                }}
                className="accent-pink-500"
              />
              <span className='text-sm'>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* BRANDS */}
      <div className='mt-5'>
        <h2 className='font-semibold mb-2 text-gray-700'>Brand</h2>

        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className='w-full px-3 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-pink-400'
        >
          <option value="All">All Brands</option>
          {uniqueBrands.map((b, i) => (
            <option key={i} value={b}>{b}</option>
          ))}
        </select>
      </div>

      {/* PRICE */}
      <div className='mt-5'>
        <h2 className='font-semibold mb-2 text-gray-700'>Price</h2>

        <div className='flex flex-col gap-2'>
          {[500, 1000, 2000, 5000, 10000, "All"].map((i, index) => (
            <label
              key={index}
              className='flex items-center gap-2 cursor-pointer hover:bg-pink-100 px-2 py-1 rounded-md transition'
            >
              <input
                type="radio"
                value={i}
                name="price"
                checked={price == i}
                onChange={(e) =>
                  setPrice(e.target.value === "All" ? null : e.target.value)
                }
                className="accent-pink-500"
              />
              <span className='text-sm'>
                {i === "All" ? "All Prices" : `Below ₹${i}`}
              </span>
            </label>
          ))}
        </div>
      </div>

    </div>
  )
}

export default ProductFilter
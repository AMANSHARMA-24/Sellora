import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate();

  const [openSidebar, setOpenSidebar] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const [itemId, setItemId] = useState('');

  return (
    <div className="flex h-screen">

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-60 bg-pink-200 p-5
        transform transition-transform duration-300
        ${openSidebar ? "translate-x-0" : "-translate-x-full"}
        sm:translate-x-0 sm:static
      `}>

        {/* Close btn (mobile) */}
        <button
          className="sm:hidden mb-4"
          onClick={() => setOpenSidebar(false)}
        >
          X
        </button>

        <ul className="flex flex-col gap-4 cursor-pointer">
          <li onClick={() => {
            navigate("addproduct");
            setOpenSearch(false);
            setOpenSidebar(false);
          }}>
            Add Product
          </li>

          <li onClick={() => {
            setOpenSearch(true);
            setOpenSidebar(false);
          }}>
            Search Product
          </li>

          <li onClick={() => {
            navigate("allusers");
            setOpenSearch(false);
            setOpenSidebar(false);
          }}>
            All Users
          </li>

          <li
            onClick={() => {
              navigate("adminorders");
              setOpenSearch(false);
              setOpenSidebar(false);
            }}
          >
            All Orders
          </li>
        </ul>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col">

        {/* Navbar (mobile only) */}
        <div className="sm:hidden p-3 bg-gray-100">
          <button onClick={() => setOpenSidebar(true)}>☰</button>
        </div>

        {/* Content */}
        <div className="p-4 flex-1 overflow-auto">

          {openSearch ? (
            <div className="flex flex-col items-center mt-10">
              <h1 className="text-xl mb-6">Enter Item ID</h1>

              <input
                value={itemId}
                onChange={(e) => setItemId(e.target.value)}
                className="border p-2 mb-4"
                placeholder="Enter item id"
              />

              <button
                className="bg-red-500 text-white p-2"
                onClick={() => {
                  setOpenSearch(false);
                  navigate(`single/${itemId}`);
                }}
              >
                Search
              </button>
            </div>
          ) : (
            <Outlet />
          )}

        </div>

      </div>
    </div>
  )
}

export default Dashboard;
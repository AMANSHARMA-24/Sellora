import React, { useEffect } from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom"
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";

import Home from "./pages/home";
import Signup from "./pages/signup";
import Login from "./pages/login";
import { Toaster } from "sonner";
import Navbar from "./components/ui/navbar";
import Footer from "./components/ui/footer";
import Profile from "./pages/Profile";
import Product from "./pages/product";
import Cart from "./pages/cart";

import { setUserData } from "./redux/userSlice";
import { setCartData } from "./redux/cartSlice";
import Dashboard from "./pages/dashboard";
import Notfound from "./pages/notfound";
import { setProductData } from "./redux/productSlice";
import SingleProduct from "./pages/singleproduct";
import AddProduct from "./pages/Admin/addProduct";
import UpdateProduct from "./pages/Admin/updateProduct";
import AllUsersPage from "./pages/Admin/allusersPage";
import CheckoutPage from "./pages/checkoutpage";
import AdminOrdersData from "./pages/Admin/adminordersdata";


export const serverUrl = "https://sellora-nhf5.onrender.com"

const App = function () {
  const {userData}= useSelector(state=>state.user)
  const dispatch = useDispatch();

  useEffect(() => {
  const fetchData = async () => {
    try {
      // Pehle user lao
      const userRes = await axios.get(`${serverUrl}/api/user/me`, {
        withCredentials: true,
      });

      const user = userRes.data.user;
      dispatch(setUserData(user));

      // Agar user hai tabhi cart lao
      if (user) {
        const cartRes = await axios.get(`${serverUrl}/api/cart/getcart`, {
          withCredentials: true,
        });

        dispatch(setCartData(cartRes.data.cart));
      } else {
        dispatch(setCartData(null));
      }

    } catch (error) {
      console.log("Sync error:", error);

      dispatch(setUserData(null));
      dispatch(setCartData(null));
    }
  };

  fetchData();
}, [dispatch]);

  const getAllProduct = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/product/getallproducts`,
          { withCredentials: true }
        );
  
        if (result.data.success) {
          dispatch(setProductData(result.data.products))
        }
  
      } catch (error) {
        console.log("API Error:", error);
      } 
    };
  
    useEffect(() => {
      getAllProduct(); 
    }, []);

  return (
    <BrowserRouter>
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<><Navbar /><Profile /><Footer /></>} />
        <Route path="/product" element={<><Navbar /><Product /></>} />
        <Route path="/cart" element={<><Navbar /><Cart /></>} />
        <Route path="/dashboard" element={(userData?.role === "admin"?<><Navbar /><Dashboard /></>:<><Navbar /><Notfound/></>)}>
           <Route path="addproduct" element={(userData?.role === "admin"?<AddProduct/>:<><Navbar /><Notfound/></>)} />
           <Route path="single/:itemId" element={<SingleProduct/>} />
           <Route path="allusers" element={<AllUsersPage/>} />
           <Route path="adminorders" element={<AdminOrdersData/>} />
        </Route>
        <Route path="/single/:itemId" element={<><Navbar /><SingleProduct/></>} />
        <Route path="/checkout" element={<><Navbar /><CheckoutPage/></>} />
        
        <Route path="/update-product/:itemId" element={(userData?.role === "admin"?<><Navbar /><UpdateProduct/></>:<><Navbar /><Notfound/></>)} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

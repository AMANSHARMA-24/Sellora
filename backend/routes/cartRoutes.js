import express from "express"

import isProtect from "../middleware/isProtect.js";
import { addToCart, getCart, removeFromCart, updateQuantity } from "../controller/cartController.js";

const cartRouter = express.Router();

cartRouter.post("/add" ,isProtect, addToCart);
cartRouter.post("/update" ,isProtect, updateQuantity);
cartRouter.post("/remove" ,isProtect, removeFromCart);
cartRouter.get("/getcart" ,isProtect, getCart);

export default cartRouter
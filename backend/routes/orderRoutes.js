import express from "express"

import isProtect from "../middleware/isProtect.js";
import { createOrder, getAdminOrdersData, getUserOrders, verifyPayment } from "../controller/orderController.js";


const orderRouter = express.Router();

orderRouter.post("/create-order" ,isProtect, createOrder);
orderRouter.post("/verify-payment" ,isProtect, verifyPayment);
orderRouter.get("/my-orders" ,isProtect, getUserOrders);
orderRouter.get("/admin-orders-data" ,isProtect, getAdminOrdersData);


export default orderRouter


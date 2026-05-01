import express from "express"
import { login, logout, signUp } from "../controller/authController.js";
import isProtect from "../middleware/isProtect.js";

const authRouter = express.Router();

authRouter.post("/signup" , signUp);
authRouter.post("/login" , login);
authRouter.post("/logout"  , logout);   // mai refreshtoken ki madad se logout kr raha hu and maine usse controller mai he hndale kr liya 
//kyuki mera acccess token expire ho jata ahi jaldi and isliye uski help se hum logout nahi kr paate 

export default authRouter
import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser";
import dbConnect from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import adminRouter from "./routes/adminRoutes.js";
import userRouter from "./routes/userRoutes.js";
import productRouter from "./routes/productRoutes.js";
import cartRouter from "./routes/cartRoutes.js";
import orderRouter from "./routes/orderRoutes.js";
dotenv.config();
const PORT = process.env.PORT || 5000
const app = express();
app.use(cors({
  origin: "https://sellora-frontend.onrender.com",
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth" , authRouter);
app.use("/api/admin" ,adminRouter);
app.use("/api/user" , userRouter)
app.use("/api/product" , productRouter)
app.use("/api/cart" , cartRouter)
app.use("/api/order" , orderRouter)
app.listen( PORT, ()=>{
    dbConnect();
    console.log("server is running on PORT:" , PORT);
})


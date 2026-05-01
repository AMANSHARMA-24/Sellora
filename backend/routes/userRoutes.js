import express from "express"
import isProtect from "../middleware/isProtect.js";
import { getUserData, updateUserData, updateUserPic } from "../controller/userController.js";
import { singleUpload } from "../middleware/multer.js";


const userRouter = express.Router();

userRouter.put("/updateuserdata/:id" ,isProtect, updateUserData);
userRouter.put("/updateuserpic" ,isProtect, singleUpload ,updateUserPic);
userRouter.get("/me" ,isProtect,getUserData);
export default userRouter



import express from "express"
import isProtect from "../middleware/isProtect.js";
import { deleteUser, getAllUsers } from "../controller/adminController.js";

const adminRouter = express.Router();

adminRouter.get("/allusers" ,isProtect, getAllUsers);
adminRouter.delete("/deleteuser/:userId" ,isProtect, deleteUser);


export default adminRouter

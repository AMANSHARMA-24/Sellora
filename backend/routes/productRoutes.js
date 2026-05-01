import express from "express"
import isProtect from "../middleware/isProtect.js";

import {multipleUpload, singleUpload} from "../middleware/multer.js";
import { addProduct, deleteProductImage, deleteProducts, getAllProducts, getSingleProduct, updateProductData, updateProductImage} from "../controller/productController.js";
import { isAdmin } from "../middleware/isAdmin.js";


const productRouter = express.Router();

productRouter.post("/addproduct" ,isProtect , isAdmin , multipleUpload, addProduct); //agar ye admin hua tabhi ye product add kr payga 
productRouter.get("/getallproducts" ,getAllProducts);
productRouter.delete("/deleteproduct/:itemId" ,isProtect , isAdmin , deleteProducts);
productRouter.put("/updateproductdata/:itemId" ,isProtect , isAdmin , updateProductData);
productRouter.put("/deleteproductimg/:itemId" ,isProtect , isAdmin , deleteProductImage);
productRouter.put("/updateproductimg/:itemId" ,isProtect , isAdmin ,multipleUpload , updateProductImage);
productRouter.get("/single/:productId" ,getSingleProduct);
export default productRouter


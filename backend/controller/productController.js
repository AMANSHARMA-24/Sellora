import Product from "../model/productmodel.js";
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";
import Cart from "../model/cartmodel.js";


// helper
const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "products" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    streamifier.createReadStream(file.buffer).pipe(stream);
  });
};

export const addProduct = async (req, res) => {
  try {
    const userId = req.id;

    const {
      productName,
      productDesc,
      productPrice,
      category,
      brand,
    } = req.body;

    if (!productName || !productDesc || !productPrice || !category || !brand) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    let productImg = [];

    if (req.files && req.files.length > 0) {
      const uploadResults = await Promise.all(
        req.files.map((file) => uploadToCloudinary(file))
      );

      productImg = uploadResults.map((item) => ({
        url: item.secure_url,
        public_id: item.public_id,
      }));
    }


    const product = await Product.create({
      userId,
      productName,
      productDesc,
      productPrice,
      category,
      brand,
      productImg,
    });

    return res.status(201).json({
      success: true,
      message: "Product Added Successfully",
      product,
    });

  } catch (error) {
    console.log("ADD PRODUCT ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Product creation failed",
    });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
};

export const deleteProducts = async (req, res) => {
  try {
    const { itemId } = req.params;

    const product = await Product.findById(itemId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "No Product Found",
      });
    }

    //Delete images
    if (product.productImg && product.productImg.length > 0) {
      for (let img of product.productImg) {
        if (img.public_id) {
          await cloudinary.uploader.destroy(img.public_id);
        }
      }
    }

    //Remove product from all carts
    const carts = await Cart.find({ "cartItems.product": itemId });

    for (let cart of carts) {
      cart.cartItems = cart.cartItems.filter(
        (item) => item.product.toString() !== itemId
      );

      cart.totalPrice = cart.cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );

      await cart.save();
    }

    //Delete product
    await Product.findByIdAndDelete(itemId);

    return res.status(200).json({
      success: true,
      message: "Deleted Successfully",
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateProductData = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { productName, productDesc, productPrice, category, brand } = req.body;

    const product = await Product.findById(itemId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    //Update product fields
    if (productName) product.productName = productName;
    if (productDesc) product.productDesc = productDesc;
    if (productPrice) product.productPrice = productPrice;
    if (category) product.category = category;
    if (brand) product.brand = brand;

    await product.save();

    //Update cart prices because we manually stores the price of each item in cart
    if (productPrice) {
      const carts = await Cart.find({ "cartItems.product": itemId });

      for (let cart of carts) {
        cart.cartItems = cart.cartItems.map((item) => {
          if (item.product.toString() === itemId) {
            item.price = productPrice; // ✅ update price
          }
          return item;
        });

        //Recalculate total
        cart.totalPrice = cart.cartItems.reduce(
          (acc, item) => acc + item.price * item.quantity,
          0
        );

        await cart.save();
      }
    }

    return res.status(200).json({
      success: true,
      message: "Product + Cart updated successfully",
      product,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Product update failed",
    });
  }
};

export const deleteProductImage = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { public_id } = req.body;

    const product = await Product.findById(itemId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    //cloudinary se image delete kr do 
    await cloudinary.uploader.destroy(public_id);

    //ab filter kr denge product image array ko
    let productImg = [];
    productImg = product.productImg.filter(
      (obj) => obj.public_id !== public_id
    );

    //ab ye filtered array ko hum product mai daal denge 
    product.productImg = productImg;
    await product.save();

    return res.status(200).json({
      success: true,
      message: "Image Deleted successfully",
      product,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Image  update failed",
    });
  }
}

export const updateProductImage = async (req, res) => {
  try {
    const { itemId } = req.params;

    const product = await Product.findById(itemId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // check multiple files
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No images uploaded",
      });
    }

    // max 5 total images constraint
    if (product.productImg.length + req.files.length > 5) {
      return res.status(400).json({
        success: false,
        message: "Max 5 images allowed per product",
      });
    }

    // upload each image
    for (let file of req.files) {
      const result = await uploadToCloudinary(file);

      product.productImg.push({
        url: result.secure_url,
        public_id: result.public_id,
      });
    }

    await product.save();

    return res.status(200).json({
      success: true,
      message: "Images added successfully",
      product,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSingleProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    if (!productId) {
      return res.status(400).json({ message: "Provide Item Id" });
    }
    const item = await Product.findById(productId);
    if (!item) {
      return res.status(404).json({ message: "Item Not Found" });
    }
    return res.status(200).json({
      success: true,
      product: item,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Not able to find single Product",
    });
  }
};
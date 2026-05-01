import Cart from "../model/cartmodel.js";
import Product from "../model/productmodel.js";

// ====================== GET CART ======================
export const getCart = async (req, res) => {
  try {
    const userId = req.id;

    const cart = await Cart.findOne({ userId }).populate(
      "cartItems.product"
    );

    if (!cart) {
      return res.status(200).json({
        success: true,
        message: "Cart is empty",
        cart: null,
      });
    }

    return res.status(200).json({
      success: true,
      cart,
    });
  } catch (error) {
    console.error("Error in getCart:", error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// ====================== ADD TO CART ======================
export const addToCart = async (req, res) => {
  try {
    const userId = req.id;
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const price = product.productPrice;

    let cart = await Cart.findOne({ userId });

    // CREATE NEW CART
    if (!cart) {
      cart = new Cart({
        userId,
        cartItems: [
          {
            product: productId,
            quantity,
            price,
          },
        ],
        totalPrice: price * quantity,
      });

      await cart.save();
    }
    // UPDATE EXISTING CART
    else {
      const itemIndex = cart.cartItems.findIndex(
        (item) => item.product.toString() === productId
      );

      if (itemIndex > -1) {
        cart.cartItems[itemIndex].quantity += quantity;
      } else {
        cart.cartItems.push({
          product: productId,
          quantity,
          price,
        });
      }

      cart.totalPrice = cart.cartItems.reduce((acc, item) => {
        return acc + item.price * item.quantity;
      }, 0);

      await cart.save();
    }

    // ALWAYS RETURN POPULATED CART
    const updatedCart = await Cart.findOne({ userId }).populate(
      "cartItems.product"
    );

    return res.status(200).json({
      success: true,
      message: "Product added to cart",
      cart: updatedCart,
    });
  } catch (error) {
    console.error("Add to cart error:", error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// ====================== UPDATE QUANTITY ======================
export const updateQuantity = async (req, res) => {

  try {
    const userId = req.id;
    const { productId, type } = req.body;

    if (!["inc", "dec"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid type (use inc or dec)",
      });
    }

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const itemIndex = cart.cartItems.findIndex(
      (item) => item.product.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    // INCREASE
    if (type === "inc") {
      cart.cartItems[itemIndex].quantity += 1;
    }

    // DECREASE
    if (type === "dec") {
      if (cart.cartItems[itemIndex].quantity === 1) {
        return res.status(400).json({
          success: false,
          message: "Quantity cannot be less than 1",
        });
      }

      cart.cartItems[itemIndex].quantity -= 1;
    }

    // RECALCULATE TOTAL
    cart.totalPrice = cart.cartItems.reduce((acc, item) => {
      return acc + item.price * item.quantity;
    }, 0);

    await cart.save();

    // POPULATED RESPONSE
    const updatedCart = await Cart.findOne({ userId }).populate(
      "cartItems.product"
    );

    return res.status(200).json({
      success: true,
      message: "Quantity updated",
      cart: updatedCart,
    });
  } catch (error) {
    console.error("Update quantity error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};



export const removeFromCart = async (req, res) => {
  try {
    const userId = req.id;
    const { productId } = req.body;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    // Find item index
    const itemIndex = cart.cartItems.findIndex(
      (item) => item.product.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    // Remove item
    cart.cartItems.splice(itemIndex, 1);

    // Recalculate total price
    cart.totalPrice = cart.cartItems.reduce((acc, item) => {
      return acc + item.price * item.quantity;
    }, 0);

    await cart.save();

    // Return populated cart
    const updatedCart = await Cart.findOne({ userId }).populate(
      "cartItems.product"
    );

    return res.status(200).json({
      success: true,
      message: "Product removed from cart",
      cart: updatedCart,
    });

  } catch (error) {
    console.error("Remove cart error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
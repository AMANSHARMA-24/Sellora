import razorpay from "../config/razorpay.js";
import Order from "../model/ordermodel.js";
import crypto from "crypto";

export const createOrder = async (req, res) => {
  try {
    const { totalAmount } = req.body;

    const options = {
      amount: totalAmount * 100,
      currency: "INR",
    };

    const razorpayOrder = await razorpay.orders.create(options);

    res.status(200).json({
      success: true,
      razorpayOrder,
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};




export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      orderData // frontend se pura order bheja
    } = req.body;

    const body = razorpayOrderId + "|" + razorpayPaymentId;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature === razorpaySignature) {
      
      // SAVE ORDER HERE
      const newOrder = await Order.create({
        ...orderData,
        paymentStatus: "paid",
        razorpayOrderId,
        razorpayPaymentId,
      });

      return res.json({
        success: true,
        message: "Payment verified & order placed",
        order: newOrder,
      });

    } else {
      return res.status(400).json({
        success: false,
        message: "Verification Failed",
      });
    }

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const userId = req.id; 

    const orders = await Order.find({ userId })
      .sort({ createdAt: -1 }); 

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
    });
  }
};




export const getAdminOrdersData = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    // Total Sales Calculation
    let totalSales = 0;

    orders.forEach((order) => {
      if (order.paymentStatus === "paid") {
        totalSales += order.totalAmount;
      }
    });

    // Total Orders Count
    const totalOrders = orders.length;

    // Paid vs Pending Stats
    const paidOrders = orders.filter(o => o.paymentStatus === "paid").length;
    const pendingOrders = orders.filter(o => o.paymentStatus !== "paid").length;

    res.status(200).json({
      success: true,
      totalSales,
      totalOrders,
      paidOrders,
      pendingOrders,
      orders,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch admin data",
    });
  }
};
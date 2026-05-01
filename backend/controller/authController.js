import bcrypt from "bcryptjs";
import { User } from "../model/usermodel.js";
import { generateAccessToken, generateRefreshToken } from "../config/token.js";

import jwt from "jsonwebtoken"

export const signUp = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPass = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      phone,
      password: hashedPass,
    });

    return res.status(201).json({
      success:true,
      message: "User registered successfully",
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (err) {
    return res.status(500).json({ 
      success:false,
      message: err.message });
  }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // access token generate kar rahe hain
    const accesstoken = generateAccessToken(user._id);
  


    // access token ko cookie me set kar rahe hain
    res.cookie("accessToken", accesstoken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge:  7 * 24 * 60 * 60 * 1000,
    });

    // response send kar rahe hain
    return res.status(200).json({
      success:true,
      message: "Login successful",
      user
    });
  } catch (err) {
    return res.status(500).json({ 
      success:false,
      message: err.message });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("accessToken", {
      httpOnly: true,
      secure: true, // production me true
      sameSite: "strict",
    });

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Logout failed",
    });
  }
};
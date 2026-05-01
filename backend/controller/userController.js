import cloudinary from "../config/cloudinary.js";
import { User } from "../model/usermodel.js";
import streamifier from "streamifier";

export const updateUserData = async (req, res) => {
  try {

    const targetUserId = req.params.id;
    const loggedInUserId = req.id; // only ID



    // check target user exists
    const user = await User.findById(targetUserId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found"
      });
    }

    // fetch logged-in user from DB
    const loggedInUser = await User.findById(loggedInUserId);

    if (!loggedInUser) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
    }

    // permission check
    const isAdmin = loggedInUser.role === "admin";

    const isSelf =
      loggedInUserId.toString() === targetUserId.toString();

    if (!isAdmin && !isSelf) {
      return res.status(403).json({
        success: false,
        message: "Not allowed to update this user"
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      targetUserId,
      { $set: req.body },
      { returnDocument: "after" }
    );

    return res.status(200).json({
      success: true,
      message: "Data Updated",
      user: updatedUser
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Update Failed"
    });
  }
};

export const updateUserPic = async (req, res) => {
  try {
    const loggedInUserId = req.id;

    const user = await User.findById(loggedInUserId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    //  Delete old image from cloudinary
    if (user.profilePicPublicId) {
      await cloudinary.uploader.destroy(user.profilePicPublicId);
    }

    //  Upload new image
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "profile_pics" },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );

      streamifier.createReadStream(req.file.buffer).pipe(stream);
    });

    // 3. Update user in DB
    user.profilePic = result.secure_url;
    user.profilePicPublicId = result.public_id;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile picture updated successfully",
      profilePic: user.profilePic,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Update Failed",
    });
  }
};



export const getUserData = async (req, res) => {
  try {
    const userId = req.id; // from auth middleware

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {
    console.log("Get User Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
import jwt from "jsonwebtoken";

// ACCESS TOKEN
export const generateAccessToken = (userId) => {
  try {
    const token = jwt.sign(
      { id: userId },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "7d" }
    );

    return token;
  } catch (error) {
    console.error("Access token generation failed:", error.message);
    throw new Error("Access token generation failed");
  }
};

// REFRESH TOKEN
export const generateRefreshToken = (userId) => {
  try {
    const token = jwt.sign(
      { id: userId },
      process.env.REFRESH_TOKEN_SECRET,
      { expiresIn: "7d" }
    );

    return token;
  } catch (error) {
    console.error("Refresh token generation failed:", error.message);
    throw new Error("Refresh token generation failed");
  }
};

import jwt from "jsonwebtoken";
import User from "../models/auth.js";
import { success, error } from "../utils/response.js";
import { sendemail } from "../utils/email.js";


const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

// POST /api/auth/register
export const register = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;
    if (!name || !email || !password) return error(res, "Name, email and password required.", 400);

    const exists = await User.findOne({ email });
    if (exists) return error(res, "Email already registered.", 400);

    const user  = await User.create({ name, email, password, phone, role: role || "AGENT" });
    const token = signToken(user._id);
    return success(res, { user, token }, "Registered successfully.", 201);
  } catch (err) {
    return error(res, err.message);
  }
};



// GET /api/auth/me
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    return success(res, user);
  } catch (err) {
    return error(res, err.message);
  }
};

// POST /api/auth/login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return error(res, "Email and password required.", 400);

    const user = await User.findOne({ email }).select("+password");
    if (!user)          return error(res, "Invalid email or password.", 401);
    if (!user.isActive) return error(res, "Account deactivated. Contact admin.", 401);

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return error(res, "Invalid email or password.", 401);

   
    const verifyToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET + "_verify",
      { expiresIn: "10m" }
    );

    
    const verifyLink = `http://localhost:5000/api/auth/verify-login?token=${verifyToken}`;


    await sendemail(user.email, user.name, verifyLink);

    return success(res, null, "Verification email bhej di! Link click karke login karein.");

  } catch (err) {
    return error(res, err.message);
  }
};

// GET /api/auth/verify-login
export const verifyLogin = async (req, res) => {
  try {
    const { token } = req.query;
    if (!token) return error(res, "Token missing.", 400);

    // Verify token check 
    const decoded = jwt.verify(token, process.env.JWT_SECRET + "_verify");

    const user = await User.findById(decoded.userId);
    if (!user) return error(res, "User nahi mila.", 404);


    const loginToken = signToken(user._id);

   
    res.redirect(`${process.env.FRONTEND_URL}/auth-callback?token=${loginToken}`);

  } catch (err) {
    res.redirect(`${process.env.FRONTEND_URL}/login?error=link_expired`);
  }
};


// PUT /api/auth/updateprofile
export const updateProfile = async (req, res) => {
  try {
      const { name, phone, email } = req.body; 
    const user = await User.findByIdAndUpdate(req.user._id, { name, phone, email }, { new: true, runValidators: true });
    return success(res, user, "Profile updated.");
  } catch (err) {
    return error(res, err.message);
  }
};

// PUT /api/auth/changepassword
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select("+password");

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) return error(res, "Current password is incorrect.", 400);

    user.password = newPassword;
    await user.save();
    return success(res, null, "Password changed successfully.");
  } catch (err) {
    return error(res, err.message);
  }
};

// GET /api/auth/agents 
export const getAgents = async (req, res) => {
  try {
    const agents = await User.find({ role: "AGENT" }).select("-password");
    return success(res, agents);
  } catch (err) {
    return error(res, err.message);
  }
};

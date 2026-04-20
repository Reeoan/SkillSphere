const User = require("../models/User");
const Request = require("../models/Request");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// 🔹 GENERATE TOKEN
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET || "secret",
    { expiresIn: "7d" }
  );
};


// 🔹 REGISTER
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🔹 LOGIN (🔥 FIXED)
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = generateToken(user._id);

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🔹 RESET PASSWORD
const resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
      return res.status(400).json({ message: "All fields required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);

    await user.save();

    res.json({ message: "Password reset successful" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🔹 UPDATE PROFILE (Role + Skills)
const updateProfile = async (req, res) => {
  try {
    const { role, skillsToLearn, skillsToTeach } = req.body;

    const user = await User.findById(req.user);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.role = role;

    if (skillsToLearn) user.skillsToLearn = skillsToLearn;
    if (skillsToTeach) user.skillsToTeach = skillsToTeach;

    await user.save();

    res.json({
      message: "Profile updated successfully",
      user
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🔹 GET ALL USERS
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🔹 MATCH USERS (NEW LOGIC)
const matchUsers = async (req, res) => {
  try {
    const currentUser = await User.findById(req.user);

    if (!currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const matchedUsers = await User.find({
      _id: { $ne: currentUser._id },
      skillsToTeach: { $in: currentUser.skillsToLearn }
    }).select("-password");

    res.json({
      message: "Matched users",
      matches: matchedUsers
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🔹 SEND REQUEST
const sendRequest = async (req, res) => {
  try {
    const { toUserId, skill } = req.body;

    const request = await Request.create({
      fromUser: req.user,
      toUser: toUserId,
      skill
    });

    res.json({
      message: "Request sent",
      request
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ✅ EXPORTS
module.exports = {
  registerUser,
  loginUser,
  resetPassword,
  updateProfile,   // 🔥 new
  getAllUsers,
  matchUsers,
  sendRequest
};
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  resetPassword,
  updateProfile,
  getAllUsers,
  matchUsers,
  sendRequest
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");


// 🔐 AUTH ROUTES
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/reset-password", resetPassword);


// 👤 PROFILE (🔥 NEW MAIN ROUTE)
router.put("/profile", protect, updateProfile);


// 👥 USERS
router.get("/", protect, getAllUsers);


// 🔍 MATCH USERS
router.get("/match", protect, matchUsers);


// 📩 SEND REQUEST
router.post("/request", protect, sendRequest);


// 🔒 TEST PROTECTED ROUTE
router.get("/test", protect, (req, res) => {
  res.json({
    message: "Access granted",
    userId: req.user
  });
});


module.exports = router;
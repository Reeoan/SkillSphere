const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const requestController = require("../controllers/requestController");


// 📤 Send request
router.post("/send/:id", protect, requestController.sendRequest);


// 📥 Get all my requests (IMPORTANT - fixes your error)
router.get("/my", protect, requestController.getMyRequests);


// ✅ Accept request
router.put("/accept/:id", protect, requestController.acceptRequest);


// ❌ Reject request
router.put("/reject/:id", protect, requestController.rejectRequest);


// 🎥 Get accepted sessions
router.get("/accepted", protect, requestController.getAcceptedRequests);


// ✅ Complete session
router.put("/complete/:id", protect, requestController.completeSession);


// ⭐ Add review
router.put("/review/:id", protect, requestController.addReview);


module.exports = router;
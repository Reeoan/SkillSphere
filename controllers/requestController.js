const Request = require("../models/Request");
const User = require("../models/User");


// 📤 Send Request
const sendRequest = async (req, res) => {
  try {
    const senderId = req.user.id;
    const receiverId = req.params.id;
    const { skill } = req.body;

    if (senderId === receiverId) {
      return res.status(400).json({ message: "Cannot send request to yourself" });
    }

    if (!skill) {
      return res.status(400).json({ message: "Skill is required" });
    }

    const existingRequest = await Request.findOne({
      fromUser: senderId,
      toUser: receiverId,
      status: "pending",
    });

    if (existingRequest) {
      return res.status(400).json({ message: "Request already exists" });
    }

    const newRequest = await Request.create({
      fromUser: senderId,
      toUser: receiverId,
      skill,
    });

    res.status(201).json(newRequest);

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// 📥 Get My Requests
const getMyRequests = async (req, res) => {
  try {
    const userId = req.user.id;

    const requests = await Request.find({
      $or: [{ fromUser: userId }, { toUser: userId }],
    });

    res.status(200).json(requests);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// ✅ Accept Request
const acceptRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    request.status = "accepted";
    request.meetingLink = `https://meet.jit.si/skillsphere-${request._id}`;

    await request.save();

    res.json({
      message: "Request accepted",
      meetingLink: request.meetingLink,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// ❌ Reject Request
const rejectRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    request.status = "rejected";
    await request.save();

    res.json({ message: "Request rejected" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// 🎥 Get Accepted Sessions
const getAcceptedRequests = async (req, res) => {
  try {
    const userId = req.user.id;

    const requests = await Request.find({
      $or: [{ fromUser: userId }, { toUser: userId }],
      status: "accepted",
    });

    res.json(requests);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// ✅ Complete Session
const completeSession = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    request.status = "completed";
    await request.save();

    res.json({ message: "Session completed" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// ⭐ Add Review
const addReview = async (req, res) => {
  try {
    const { rating, review } = req.body;

    const request = await Request.findById(req.params.id);

    request.rating = rating;
    request.review = review;

    await request.save();

    res.json({ message: "Review added" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = {
  sendRequest,
  getMyRequests,
  acceptRequest,
  rejectRequest,
  getAcceptedRequests,
  completeSession,
  addReview,
};
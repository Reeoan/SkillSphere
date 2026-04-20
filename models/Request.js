const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    // 👤 Sender (who is requesting)
    fromUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // 👤 Receiver (who will teach/help)
    toUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // 🧠 Skill requested
    skill: {
      type: String,
      required: true,
      trim: true,
    },

    // 💬 Optional message
    message: {
      type: String,
      trim: true,
      maxlength: 300,
    },

    // 🔄 Request lifecycle
    status: {
      type: String,
      enum: ["pending", "accepted", "completed", "rejected", "cancelled"],
      default: "pending",
    },

    // 🎯 Points system
    points: {
      type: Number,
      default: 10,
      min: 0,
    },

    // 📅 Session scheduling
    scheduledAt: {
      type: Date,
    },

    // 🔗 Meeting link (NEXT FEATURE READY 🚀)
    meetingLink: {
      type: String,
      trim: true,
    },

    // ✅ Completion tracking
    completedAt: {
      type: Date,
    },

    // ⭐ Rating system
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },

    review: {
      type: String,
      trim: true,
      maxlength: 500,
    },
  },
  {
    timestamps: true,
  }
);


// 🚫 Prevent duplicate pending requests
requestSchema.index(
  { fromUser: 1, toUser: 1, skill: 1, status: 1 },
  {
    unique: true,
    partialFilterExpression: { status: "pending" },
  }
);


// ⚡ Performance indexes
requestSchema.index({ createdAt: -1 });


module.exports = mongoose.model("Request", requestSchema);
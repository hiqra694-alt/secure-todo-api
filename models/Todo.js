const mongoose = require("mongoose");

// This defines the strict rules for a To-Do task
const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    completed: {
      type: Boolean,
      default: false, // By default, a new task is not completed
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // This secretly links the task to the specific user who created it!
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Todo", todoSchema);
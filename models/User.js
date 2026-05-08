const mongoose = require("mongoose");

// This defines the strict rules for a User
const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // No two users can have the same email
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true } // Automatically adds 'createdAt' and 'updatedAt' dates
);

module.exports = mongoose.model("User", userSchema);
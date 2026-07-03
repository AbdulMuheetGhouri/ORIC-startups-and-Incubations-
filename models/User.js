const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  username: {
    type: String,
    required: true,
    unique: true,
  },
  role: {
    type: String,
    enum: ["student", "faculty", "investor"],
    required: true,
  },
  password: {
    type: String,
    required: true, // remember to hash this with bcrypt before saving
  },

  // Investor-only fields (optional unless role === "investor")
  companyName: {
    type: String,
  },
  orgEmail: {
    type: String,
  },
  location: {
    type: String,
  },
  website: {
    type: String,
  },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
const mongoose = require("mongoose");
const validator = require("validator");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 3,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: validator.isEmail,
      message: "Please enter a valid email",
    },
  },

  role: {
    type: String,
    required: true,
    enum: ["Instructor", "Student"],
  },
});

// Indexes
// email already has an index because of unique: true

module.exports = mongoose.model("User", userSchema);
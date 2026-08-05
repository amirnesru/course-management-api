const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 3,
    trim: true,
  },

  description: {
    type: String,
    required: true,
    trim: true,
  },

  price: {
    type: Number,
    required: true,
    min: 0,
  },

  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});


// Indexes
courseSchema.index({ title: "text" });
courseSchema.index({ price: 1 });
courseSchema.index({ instructor: 1 });


module.exports = mongoose.model("Course", courseSchema);
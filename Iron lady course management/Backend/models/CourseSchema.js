const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    duration: {
      type: String,
      required: true
    },

    level: {
      type: String,   // ✅ NO enum → accepts any value
      required: true
    },

    status: {
      type: String,
      default: "Active"
    },

    createdBy: {
      type: String,
      default: "Admin"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Course", courseSchema);

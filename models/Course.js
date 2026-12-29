const mongoose = require("mongoose");
const schema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    caption: {
      type: String,
      required: true,
    },
    href: {
      type: String,
      required: true,
    },
    support: {
      type: String,
      required: true,
    },
    discount: {
      type: Number,
      default: 0,
    },
    cover: {
      type: String,
      required: true,
    },
    teacher: {
      type: mongoose.Types.ObjectId,
      ref: "Teacher",
      required: true,
    },
  },
  { timestamps: true },
);
const model = mongoose.model("Course", schema);
module.exports = model;

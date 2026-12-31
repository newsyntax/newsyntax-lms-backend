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
    cover: {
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
    teacher: {
      type: mongoose.Types.ObjectId,
      ref: "Teacher",
      required: true,
    },
    category: {
      type: mongoose.Types.ObjectId,
      ref: "Category",
      required: true,
    },
  },
  { timestamps: true },
);
const model = mongoose.model("Course", schema);
module.exports = model;

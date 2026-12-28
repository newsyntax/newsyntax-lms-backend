const mongoose = require("mongoose");
const schema = mongoose.Schema(
  {
    fullname: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
      enum: ["ADMIN", "USER"],
      default: "USER",
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);
const model = mongoose.model("User", schema);
module.exports = model;

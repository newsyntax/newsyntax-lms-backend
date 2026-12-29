const validator = require("fastest-validator");
const mongoose = require("mongoose");
const v = new validator();
const schema = {
  title: {
    type: "sring",
  },
  caption: {
    type: "sring",
  },
  href: {
    type: "sring",
  },
  support: {
    type: "sring",
  },
  cover: {
    type: "sring",
  },
  teacher: {
    type: mongoose.Types.ObjectId,
    ref: "Teacher",
  },
  $$strict: true,
};

const check = v.compile(schema);
module.exports = check;

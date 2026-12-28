const Validator = require("fastest-validator");
const v = new Validator();
const schema = {
  fullname: {
    type: "string",
  },
  username: {
    type: "string",
  },
  email: {
    type: "string",
  },
  phone: {
    type: "string",
  },
  password: {
    type: "string",
  },
  $$strict: true,
};

const check = v.compile(schema);
module.exports = check;

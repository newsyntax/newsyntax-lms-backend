const UsersModel = require("../models/User");

exports.getAllUsers = async (req, res) => {
  const users = await UsersModel.find({});
  res.json(users);
};

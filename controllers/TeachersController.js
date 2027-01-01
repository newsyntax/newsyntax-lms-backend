const TeachersModel = require("../models/Teacher");

exports.getAll = async (req, res) => {
  const teachers = await TeachersModel.find({});
  res.json(teachers);
};

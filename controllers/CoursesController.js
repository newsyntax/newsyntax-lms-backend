const CoursesModel = require("../models/Course");

exports.getAll = async (req, res) => {
  try {
    const courses = await CoursesModel.find({});
    res.json(courses);
  } catch (error) {
    return res.json(`operation field: ${error}`);
  }
};

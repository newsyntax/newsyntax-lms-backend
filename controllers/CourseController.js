const CoursesModel = require("../models/Course");

exports.getAllCourses = async (req, res) => {
  const courses = await CoursesModel.find({});
  res.json(courses);
};

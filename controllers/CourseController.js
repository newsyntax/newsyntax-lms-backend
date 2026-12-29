const CoursesModel = require("../models/Course");
const CourseValidator = require("../validators/CourseValidator");

exports.getAllCourses = async (req, res) => {
  try {
    const courses = await CoursesModel.find({});
    res.json(courses);
  } catch (error) {
    return req.json(`operation faild: ${error}`);
  }
};

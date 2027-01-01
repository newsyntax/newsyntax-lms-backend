const CoursesModel = require("../models/Course");
const CategoriesModel = require("../models/Category");
const TeachersModel = require("../models/Teacher");

exports.getAll = async (req, res) => {
  try {
    const courses = await CoursesModel.find({})
      .populate("teacher", "-password")

      .populate("category");
    res.json(courses);
  } catch (error) {
    return res.json(`operation field: ${error}`);
  }
};

exports.createCourse = async (req, res) => {
  const { title, caption, href, cover, support, teacher, category } = req.body;

  try {
    //check if the course already created
    const isCourseAlready = await CoursesModel.findOne({ href });
    if (isCourseAlready) {
      return res.json("course already exits");
    }

    //check is the category  exits
    const isCategoryAlreadyExsits = await CategoriesModel.findOne({
      _id: category,
    });
    if (!isCategoryAlreadyExsits) {
      return res.json("no such category");
    }

    //chekc if the teacher exits
    const isTeacherAlreadyExsits = await TeachersModel.findOne({
      _id: teacher,
    });
    if (!isTeacherAlreadyExsits) {
      return res.json("no such teacher");
    }

    //create new course
    const course = await CoursesModel.create({
      title,
      caption,
      href,
      cover: req.file.filename,
      support,
      teacher,
      category,
    });
    res.json(`${course.title} - created successfully`);
  } catch (error) {
    return res.json(`operation field: ${error}`);
  }
};

const CoursesModel = require("../models/Course");

exports.getAllCourses = async (req, res) => {
  try {
    const courses = await CoursesModel.find({});
    res.json(courses);
  } catch (error) {
    return req.json(`operation faild: ${error}`);
  }
};

exports.create = async (req, res) => {
  const { title, caption, support, discount, cover, teacher, href } = req.body;
  try {
    //check if the course already exsist
    const isCourseAlreadyExists = await CoursesModel.findOne({ href });
    if (isCourseAlreadyExists) {
      return res.json(`${href} already exits, please create a new course`);
    }

    //creating a new course
    const course = await CoursesModel.create({
      title,
      caption,
      support,
      discount,
      cover: req.file.filename,
      teacher,
      href,
    });
    res.json(`${course.title} - created successfully`);
  } catch (error) {
    console.log(error);
    return res.json(`operation faild: ${error}`);
  }
};

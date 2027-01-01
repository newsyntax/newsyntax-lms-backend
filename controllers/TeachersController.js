const TeachersModel = require("../models/Teacher");
const bcrypt = require("bcrypt");

exports.getAll = async (req, res) => {
  try {
    const teachers = await TeachersModel.find({});
    res.json(teachers);
  } catch (error) {
    return res.json(`operation faild: ${error}`);
  }
};

exports.create = async (req, res) => {
  const { fullname, username, email, phone, role, password, profile } =
    req.body;
  try {
    //check if the teacher already exits
    const isTeacherAlreadyExits = await TeachersModel.findOne({
      $or: [{ username }, { email }, { phone }],
    });
    if (isTeacherAlreadyExits) {
      return res.json("teacher already exists");
    }

    // hashing the password
    const hashedPassword = await bcrypt.hash(password, 5);

    //create new teacher
    const teacher = await TeachersModel.create({
      fullname,
      username,
      email,
      phone,
      role,
      password: hashedPassword,
      profile: req.file.filename,
    });

    res.json(`${teacher.fullname} - teacher created`);
  } catch (error) {
    return res.json(`operation faild: ${error}`);
  }
};

const TeachersModel = require("../models/Teacher");
const bcrypt = require("bcrypt");
const IDValidator = require("../validators/IDValidator");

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

exports.updateOne = async (req, res) => {
  const { id, fullname, username, email, phone, profile } = req.body;
  //ID validation
  if (!IDValidator(id)) {
    return res.json("invalid ID");
  }
  try {
    //check is the teacher exsits
    const isTeacherExits = await TeachersModel.findOne({ _id: id });
    if (!isTeacherExits) {
      return res.json("no such teacher");
    }

    //update teacher
    await TeachersModel.updateOne(
      { _id: id },
      {
        fullname,
        username,
        email,
        phone,
        profile: req.file.filename,
      },
    );
    res.json("teacher updated");
  } catch (error) {
    return res.json(`operation faild: ${error}`);
  }
};

exports.updateTeacherByItSelf = async (req, res) => {
  const { fullname, username, email, phone, profile, password } = req.body;

  try {
    //check is the teacher exsits
    const isTeacherExits = await TeachersModel.findOne({ _id: req.user._id });
    if (!isTeacherExits) {
      return res.json("no such teacher");
    }

    const hashedPassword = await bcrypt.hash(password, 5);

    //update teacher
    await TeachersModel.updateOne(
      { _id: id },
      {
        fullname,
        username,
        email,
        phone,
        password: hashedPassword,
        profile: req.file.filename,
      },
    );
    res.json("teacher updated");
  } catch (error) {
    return res.json(`operation faild: ${error}`);
  }
};
exports.removeOne = async (req, res) => {
  const { id } = req.body;
  //ID validation
  if (!IDValidator(id)) {
    return res.json("invalid ID");
  }
  try {
    //check is the teacher exsits
    const isTeacherExits = await TeachersModel.findOne({ _id: id });
    if (!isTeacherExits) {
      return res.json("no such teacher");
    }

    //delete teacher
    await TeachersModel.deleteOne({ _id: id });
    res.json("teacher deleted");
  } catch (error) {
    return res.json(`operation faild: ${error}`);
  }
};

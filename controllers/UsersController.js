const UsersModel = require("../models/User");
const BanUserModel = require("../models/BanUsers");
const IDValidator = require("../validators/IDValidator");
const validator = require("../validators/UserValidator");
const bcrypt = require("bcrypt");

// manage users
exports.getAllUsers = async (req, res) => {
  const users = await UsersModel.find({});
  res.json(users);
};

exports.create = async (req, res) => {
  //information validation
  const isValidInfos = validator(req.body);
  if (!isValidInfos) {
    return res.json(isValidInfos);
  }

  try {
    const { fullname, username, email, phone, password, role } = req.body;

    //checking if the user already exists
    const isUserAlreadyExists = await UsersModel.findOne({
      $or: [{ username }, { email }, { phone }],
    });

    if (isUserAlreadyExists) {
      return res.status(409).json("user already exsits, you can not signup");
    }

    //checking if the user already banned
    const isUserBanned = await BanUserModel.findOne({
      $or: [{ username }, { email }, { phone }],
    });
    if (isUserBanned) {
      return res
        .status(409)
        .json("your account banned before, try again later");
    }

    //hashing or encryptign user password
    const hashpassword = await bcrypt.hash(password, 5);

    //save user info in database
    const user = await UsersModel.create({
      fullname,
      username,
      email,
      phone,
      password: hashpassword,
      role,
    });

    res.json(`${user.fullname} - created successfully`);
  } catch (error) {
    return res.json(`oparation faild: \n ${error}`);
  }
};

exports.updateUserByItSelf = async (req, res) => {
  //ID validation
  if (!IDValidator(req.user._id)) {
    return res.json("invalid ID");
  }
  try {
    //checking if the user exsits
    const user = await UsersModel.findOne({ _id: req.user._id });
    if (!user) {
      return res.json("no such user");
    }

    const { fullname, username, email, phone, password, role } = req.body;

    //hashing or encryptign user password
    const hashpassword = await bcrypt.hash(password, 5);

    await UsersModel.updateOne(
      { _id: req.user._id },
      { fullname, username, email, phone, password: hashpassword, role },
    );
    res.json("user updated successfully");
  } catch (error) {
    res.json(`operation field: ${error}`);
  }
};

exports.updateByAdmin = async (req, res) => {
  //ID validation
  if (!IDValidator(req.params.id)) {
    return res.json("invalid ID");
  }
  try {
    //checking if the user exsits
    const user = await UsersModel.findOne({ _id: req.params.id });
    if (!user) {
      return res.json("no such user");
    }

    const { fullname, username, email, phone, role } = req.body;

    await UsersModel.updateOne(
      { _id: req.params.id },
      { fullname, username, email, phone, role },
    );
    res.json("user updated successfully");
  } catch (error) {
    res.json(`operation field: ${error}`);
  }
};

exports.editUserRole = async (req, res) => {
  //ID validation
  if (!IDValidator(req.params.id)) {
    return res.json("invalid ID");
  }
  try {
    //checking if the user exsits
    const user = await UsersModel.findOne({ _id: req.params.id });
    if (!user) {
      return res.json("no such user");
    }

    const { role } = req.body;

    await UsersModel.updateOne({ _id: req.params.id }, { role });
    res.json(`user updated to ${role} successfully`);
  } catch (error) {
    res.json(`operation field: ${error}`);
  }
};

exports.delete = async (req, res) => {
  //ID validation
  if (!IDValidator(req.params.id)) {
    return res.json("invalid ID");
  }
  try {
    //checking if the user exsits
    const user = await UsersModel.findOne({ _id: req.params.id });
    if (!user) {
      return res.json("no such user");
    }

    await UsersModel.deleteOne({ _id: req.params.id });
    res.json(`user deleted successfully`);
  } catch (error) {
    res.json(`operation field: ${error}`);
  }
};

// manage ban users
exports.ban = async (req, res) => {
  //ID validation
  if (!IDValidator(req.params.id)) {
    return res.json("invalid ID");
  }

  try {
    //checking if the user exsits
    const user = await UsersModel.findOne({ _id: req.params.id });
    if (!user) {
      return res.json("no such user");
    }

    //check if the user already banned
    const isUserAlreadyBanned = await BanUserModel.findOne({
      $or: [
        { username: user.username },
        { email: user.email },
        { phone: user.phone },
      ],
    });
    if (isUserAlreadyBanned) {
      return res.json("the user is Already banned");
    }

    await BanUserModel.create({
      username: user.username,
      email: user.email,
      phone: user.phone,
    });

    res.json(`${user.fullname} - banned successfully`);
  } catch (error) {
    res.json(`operation field: ${error}`);
  }
};

exports.unban = async (req, res) => {
  //ID validation
  if (!IDValidator(req.params.id)) {
    return res.json("invalid ID");
  }

  try {
    //checking if the user banned before or not (is in the ban collection)
    const user = await BanUserModel.findOne({ _id: req.params.id });
    if (!user) {
      return res.json("the user is not banned");
    }

    //check of the user exits or not
    const isUserExsists = await UsersModel.findOne({
      $or: [
        { username: user.username },
        { email: user.email },
        { phone: user.phone },
      ],
    });
    if (!isUserExsists) {
      return res.json("no such user");
    }

    //un ban the user
    await BanUserModel.deleteOne({
      _id: req.params.id,
    });

    res.json(`user un-banned successfully`);
  } catch (error) {
    res.json(`operation field: ${error}`);
  }
};

exports.getAllBannedUsers = async (req, res) => {
  const bannedUsers = await BanUserModel.find({});
  res.json(bannedUsers);
};

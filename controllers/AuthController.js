const validator = require("../validators/UserValidator");
const UsersModel = require("../models/User");
const BanUsersModel = require("../models/BanUsers");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

exports.signup = async (req, res) => {
  const isValidInfos = validator(req.body);
  if (!isValidInfos) {
    return res.json(isValidInfos);
  }

  try {
    const { fullname, username, email, phone, password } = req.body;

    //checking if the user already exists
    const isUserAlreadyExists = await UsersModel.findOne({
      $or: [{ username }, { email }, { phone }],
    });

    if (isUserAlreadyExists) {
      return res.status(409).json("user already exsits, you can not signup");
    }

    //checking if the user already banned
    const isUserBanned = await BanUsersModel.findOne({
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
      role: "USER",
    });

    //generating the token
    const token = jwt.sign({ _id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "30d",
    });

    res.json(token);
  } catch (error) {
    return res.json(`oparation faild: \n ${error}`);
  }
};

exports.signin = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    //checking if the user exists
    const user = await UsersModel.findOne({
      $or: [
        { username: identifier },
        { email: identifier },
        { phone: identifier },
      ],
    });

    if (!user) {
      return res
        .status(409)
        .json("no such user, please signup and try agian later");
    }

    //checking if the user already banned
    const isUserBanned = await BanUsersModel.findOne({
      $or: [
        { username: identifier },
        { email: identifier },
        { phone: identifier },
      ],
    });
    if (isUserBanned) {
      return res
        .status(409)
        .json("your account banned before, try again later");
    }

    //check the user password correctness
    const isCorrectPassword = await bcrypt.compare(password, user.password);

    if (!isCorrectPassword) {
      return res.json(
        "your username or password is incorrect, try again later",
      );
    }

    //generating the token
    const token = jwt.sign({ _id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "30d",
    });

    res.json(token);
  } catch (error) {
    return res.json(`oparation faild: \n ${error}`);
  }
};

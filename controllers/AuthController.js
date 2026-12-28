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
  //code
  res.json("signin");
};

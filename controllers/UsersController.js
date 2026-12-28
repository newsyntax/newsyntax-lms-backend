const UsersModel = require("../models/User");
const BanUserModel = require("../models/BanUsers");
const IDValidator = require("../validators/IDValidator");

exports.getAllUsers = async (req, res) => {
  const users = await UsersModel.find({});
  res.json(users);
};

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

exports.getAllBannedUsers = async (req, res) => {
  const bannedUsers = await BanUserModel.find({});
  res.json(bannedUsers);
};

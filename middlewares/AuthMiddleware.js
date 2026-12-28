module.exports = async (req, res, next) => {
  const jwt = require("jsonwebtoken");
  const UsersModel = require("../models/User");

  //   take the token
  const authHead = req.header("authorization")?.split(" ");
  if (authHead?.length < 2) {
    return res.json("this route is not accessable,you must be login first");
  } else if (!authHead) {
    return res.json("no user token detected, sign in first");
  } else {
    try {
      // verify the token
      const token = authHead[1];
      const isValidToken = jwt.verify(token, process.env.JWT_SECRET);
      if (!isValidToken) {
        return isValidToken;
      }

      //find the user based on token payload
      const user = await UsersModel.findOne({ _id: isValidToken._id }).select(
        "-password",
      );
      if (!user) {
        return res.json("invalid user");
      }

      req.user = user;
      next();
    } catch (error) {
      return res.json(`operation faild: ${error}`);
    }
  }
};

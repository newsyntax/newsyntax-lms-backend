module.exports = async (req, res, next) => {
  if (req.user.role === "ADMIN") {
    return next();
  }
  return res.json("you do not have the permission");
};

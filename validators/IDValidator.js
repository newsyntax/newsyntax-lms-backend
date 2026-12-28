module.exports = (id) => {
  const mongoose = require("mongoose");
  const isValidID = mongoose.isValidObjectId(id);
  if (!isValidID) {
    return false;
  }
  return true;
};

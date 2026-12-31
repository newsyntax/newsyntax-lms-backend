const CategoriesModel = require("../models/Category");

exports.getAll = async (req, res) => {
  try {
    const categories = await CategoriesModel.find({});
    res.json(categories);
  } catch (error) {
    return res.json(`operation field: ${error}`);
  }
};

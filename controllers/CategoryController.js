const CategoriesModel = require("../models/Category");

exports.getAll = async (req, res) => {
  try {
    const categories = await CategoriesModel.find({});
    res.json(categories);
  } catch (error) {
    return res.json(`operation field: ${error}`);
  }
};

exports.create = async (req, res) => {
  try {
    const { title, href } = req.body;

    //check if category already exits
    const isCategoryAlreadyExsists = await CategoriesModel.findOne({ href });
    if (isCategoryAlreadyExsists) {
      return res.json("category already exits");
    }

    //create new category
    const category = await CategoriesModel.create({ title, href });
    res.json(`${category.title} - created successfully`);
  } catch (error) {
    return res.json(`operation field: ${error}`);
  }
};

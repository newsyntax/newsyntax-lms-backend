const CategoriesModel = require("../models/Category");
const IDValidatot = require("../validators/IDValidator");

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

exports.updateOne = async (req, res) => {
  try {
    const { title, href, id } = req.body;

    //check is category exits
    const isCategoryExsists = await CategoriesModel.findOne({ _id: id });
    if (!isCategoryExsists) {
      return res.json("no such category");
    }

    //update category
    await CategoriesModel.updateOne({ title, href });
    res.json(`categry - updated successfully`);
  } catch (error) {
    return res.json(`operation field: ${error}`);
  }
};

exports.removeOne = async (req, res) => {
  const { id } = req.params;

  //id validation
  const isValidID = IDValidatot(id);
  if (!isValidID) {
    return res.json(isValidID);
  }
  try {
    //check is the category  exits
    const isCategoryAlreadyExsits = await CategoriesModel.findOne({ _id: id });
    if (!isCategoryAlreadyExsits) {
      return res.json("no such category");
    }

    //remove category
    await CategoriesModel.deleteOne({ _id: id });
    res.json("category removed");
  } catch (error) {
    return res.json(`operation field: ${error}`);
  }
};

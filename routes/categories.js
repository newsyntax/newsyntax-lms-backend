const express = require("express");
const router = express.Router();
const IsAdminMiddleware = require("../middlewares/IsAdminMiddleware");
const AuthMiddleware = require("../middlewares/AuthMiddleware");
const CategoryController = require("../controllers/CategoryController");

router
  .route("/all")
  .get(AuthMiddleware, IsAdminMiddleware, CategoryController.getAll);

router
  .route("/new")
  .post(AuthMiddleware, IsAdminMiddleware, CategoryController.create);

router
  .route("/update")
  .put(AuthMiddleware, IsAdminMiddleware, CategoryController.updateOne);

router
  .route("/:id/remove")
  .delete(AuthMiddleware, IsAdminMiddleware, CategoryController.removeOne);

module.exports = router;

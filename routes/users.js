const express = require("express");
const router = express.Router();
const controller = require("../controllers/UsersController");
const AuthMiddeware = require("../middlewares/AuthMiddleware");
const IsAdminMiddleware = require("../middlewares/IsAdminMiddleware");

//manage users
router
  .route("/all")
  .get(AuthMiddeware, IsAdminMiddleware, controller.getAllUsers);
router.route("/new").post(AuthMiddeware, IsAdminMiddleware, controller.create);
router.route("/update").put(AuthMiddeware, controller.updateUserByItSelf);
router
  .route("/:id/update")
  .put(AuthMiddeware, IsAdminMiddleware, controller.updateByAdmin);
router
  .route("/:id/role")
  .put(AuthMiddeware, IsAdminMiddleware, controller.editUserRole);
router
  .route("/:id/delete")
  .delete(AuthMiddeware, IsAdminMiddleware, controller.delete);

//manage ban users
router.route("/:id/ban").post(AuthMiddeware, IsAdminMiddleware, controller.ban);
router
  .route("/ban/all")
  .get(AuthMiddeware, IsAdminMiddleware, controller.getAllBannedUsers);
router
  .route("/:id/unban")
  .delete(AuthMiddeware, IsAdminMiddleware, controller.unban);

module.exports = router;

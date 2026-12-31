const express = require("express");
const router = express.Router();
const IsAdminMiddleware = require("../middlewares/IsAdminMiddleware");
const AuthMiddleware = require("../middlewares/AuthMiddleware");
const couseController = require("../controllers/CoursesController");

// get all courses
router
  .route("/all")
  .get(AuthMiddleware, IsAdminMiddleware, couseController.getAll);

module.exports = router;

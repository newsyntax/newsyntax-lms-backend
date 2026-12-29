const IsAdminMiddleware = require("../middlewares/IsAdminMiddleware");
const AuthMiddleware = require("../middlewares/AuthMiddleware");
const courseController = require("../controllers/CourseController");

const express = require("express");
const router = express.Router();

router
  .route("/all")
  .get(AuthMiddleware, IsAdminMiddleware, courseController.getAllCourses);

router
  .route("/new")
  .post(AuthMiddleware, IsAdminMiddleware, courseController.create);

module.exports = router;

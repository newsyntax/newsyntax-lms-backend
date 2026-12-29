const IsAdminMiddleware = require("../middlewares/IsAdminMiddleware");
const AuthMiddleware = require("../middlewares/AuthMiddleware");
const courseController = require("../controllers/CourseController");

const express = require("express");
const router = express.Router();

router
  .route("/all")
  .get(AuthMiddleware, IsAdminMiddleware, courseController.getAllCourses);

module.exports = router;

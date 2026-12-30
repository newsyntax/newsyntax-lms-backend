const IsAdminMiddleware = require("../middlewares/IsAdminMiddleware");
const AuthMiddleware = require("../middlewares/AuthMiddleware");
const courseController = require("../controllers/CourseController");
const courseCoverDestination = require("../utils/Uploader");
const courseCoverUploader = courseCoverDestination(
  `${__dirname}/../public/courses-covers`,
  10_000_000,
);

const express = require("express");
const router = express.Router();

router
  .route("/all")
  .get(AuthMiddleware, IsAdminMiddleware, courseController.getAllCourses);

router
  .route("/new")
  .post(
    AuthMiddleware,
    IsAdminMiddleware,
    courseCoverUploader.single("cover"),
    courseController.create,
  );

module.exports = router;

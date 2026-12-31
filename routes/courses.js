const express = require("express");
const router = express.Router();
const IsAdminMiddleware = require("../middlewares/IsAdminMiddleware");
const AuthMiddleware = require("../middlewares/AuthMiddleware");
const couseController = require("../controllers/CoursesController");
const Uploader = require("../middlewares/UploaderMiddleware");
const CourseCoverUploader = Uploader(
  `${__dirname}/../uploads/covers`,
  10_000_000,
).single("cover");

// get all courses
router
  .route("/all")
  .get(AuthMiddleware, IsAdminMiddleware, couseController.getAll);

//create new course
router
  .route("/new")
  .post(
    AuthMiddleware,
    IsAdminMiddleware,
    CourseCoverUploader,
    couseController.createCourse,
  );

module.exports = router;

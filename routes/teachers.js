const express = require("express");
const router = express.Router();
const IsAdminMiddleware = require("../middlewares/IsAdminMiddleware");
const AuthMiddleware = require("../middlewares/AuthMiddleware");
const TeachersController = require("../controllers/TeachersController");
const Uploader = require("../middlewares/UploaderMiddleware");
const TeacherProfileUploader = Uploader(
  `${__dirname}/../uploads/teachers_profiles`,
  1_000_000,
).single("profile");

router
  .route("/all")
  .get(AuthMiddleware, IsAdminMiddleware, TeachersController.getAll);

router
  .route("/new")
  .post(
    AuthMiddleware,
    IsAdminMiddleware,
    TeacherProfileUploader,
    TeachersController.create,
  );
router
  .route("/update")
  .put(
    AuthMiddleware,
    IsAdminMiddleware,
    TeacherProfileUploader,
    TeachersController.updateOne,
  );
router
  .route("/teacher/update")
  .put(
    AuthMiddleware,
    IsAdminMiddleware,
    TeacherProfileUploader,
    TeachersController.updateTeacherByItSelf,
  );

router
  .route("/remove")
  .delete(AuthMiddleware, IsAdminMiddleware, TeachersController.removeOne);

module.exports = router;

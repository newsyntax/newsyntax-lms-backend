const express = require("express");
const router = express.Router();
const IsAdminMiddleware = require("../middlewares/IsAdminMiddleware");
const AuthMiddleware = require("../middlewares/AuthMiddleware");
const TeachersController = require("../controllers/TeachersController");

router
  .route("/all")
  .get(AuthMiddleware, IsAdminMiddleware, TeachersController.getAll);

module.exports = router;

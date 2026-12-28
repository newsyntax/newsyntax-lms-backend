const express = require("express");
const router = express.Router();
const controller = require("../controllers/UsersController");

router.route("/all").get(controller.getAllUsers);

module.exports = router;

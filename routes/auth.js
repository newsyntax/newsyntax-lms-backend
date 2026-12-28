const express = require("express");
const router = express.Router();
const controller = require("../controllers/AuthController");

router.route("/signup").post(controller.signup);
router.route("/signin").post(controller.signin);

module.exports = router;

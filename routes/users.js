const express = require("express");
const router = express.Router();
const controller = require("../controllers/UsersController");

router.route("/all").get(controller.getAllUsers);
router.route("/:id/ban").post(controller.ban);

module.exports = router;

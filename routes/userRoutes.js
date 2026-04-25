const express = require("express");
const router = express.Router();
const { registerUser } = require("../controllers/userController");
const validateUser = require("../middleware/validateUser");

router.post("/register", validateUser, registerUser);

module.exports = router;
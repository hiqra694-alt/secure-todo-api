const express = require("express");
const { register, login } = require("../controllers/authController");

const router = express.Router();

// When someone goes to /register, run the register brain function
router.post("/register", register);

// When someone goes to /login, run the login brain function
router.post("/login", login);

module.exports = router;
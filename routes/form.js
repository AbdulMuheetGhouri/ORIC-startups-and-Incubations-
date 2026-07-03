const formController = require("../controllers/form");
const express = require("express");
const router = express.Router();
const {WapAsync,validateUser} = require("../middlewares");

router.get("/", (formController.form));

router.post("/register", validateUser, WapAsync(formController.register));

module.exports = router;
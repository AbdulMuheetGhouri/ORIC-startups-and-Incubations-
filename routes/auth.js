const authController = require("../controllers/auth");

const express = require("express");
const { WapAsync } = require("../middlewares");
const router = express.Router();

router.get("/login", (authController.renderLogin));

router.post("/login", WapAsync(authController.login));

router.post("/logout", (authController.logout));

module.exports = router;
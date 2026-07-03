
const studentController = require("../controllers/student");
const express = require("express");
const router = express.Router();
const {WapAsync,isloggedin} = require("../middlewares");


router.get("/dashboard", isloggedin, WapAsync(studentController.dashboard));

router.get("/myApplications", isloggedin, WapAsync(studentController.myApplications));

router.get("/investorconnections", isloggedin, WapAsync(studentController.investorConnections));


module.exports = router;

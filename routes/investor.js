const {  isloggedin,WapAsync } = require("../middlewares");
const investorController = require("../controllers/investor");

const express = require("express");
const router = express.Router();

router.get("/investordashboard", isloggedin, WapAsync(investorController.renderInvestorDashboard));

router.get("/browsestartups", isloggedin, WapAsync(investorController.browseStartup));

router.get("/myrequests", isloggedin, WapAsync(investorController.myRequests));


module.exports = router;
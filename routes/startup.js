const { isloggedin,WapAsync,validateStartup } = require("../middlewares");

const startupController = require("../controllers/startup"); 

const express = require("express");
const router = express.Router();

router.get("/startupregister", isloggedin, (startupController.renderStartupRegister));

router.post("/startupregister", isloggedin, validateStartup, WapAsync(startupController.startupRegister));

router.get("/startup/:id", isloggedin, WapAsync(startupController.renderStartupUpdate));

router.put("/startup/:id", isloggedin,validateStartup, WapAsync(startupController.startupUpdate));

router.delete("/startup/:id", isloggedin, WapAsync(startupController.startupDestroy));

module.exports = router;
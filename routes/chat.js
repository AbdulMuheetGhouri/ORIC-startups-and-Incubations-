const {isloggedin, WapAsync} = require("../middlewares");
const chatController = require("../controllers/chat");
const express = require("express");
const router = express.Router();

router.get("/chat/:requestId", isloggedin, WapAsync(chatController.chatRequest));
router.post("/connect/:startupId", isloggedin, WapAsync(chatController.connectStartup));


module.exports = router;
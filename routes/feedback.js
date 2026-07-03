const {isloggedin,WapAsync,validateFeedback} = require("../middlewares");
const feedbackController = require("../controllers/feedback");

const express = require("express");
const router = express.Router();


router.get("/feedback", isloggedin,validateFeedback, WapAsync(feedbackController.getFeedback));
router.post("/feedback", isloggedin,validateFeedback, WapAsync(feedbackController.postFeedback));


module.exports = router;
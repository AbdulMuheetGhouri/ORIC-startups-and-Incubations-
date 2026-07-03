const { isloggedin, WapAsync} = require("../middlewares");

const connectionRequestController = require("../controllers/connectionRequest");
const express = require("express");
const router = express.Router();

router.post("/connectionrequest/:requestId/accept", isloggedin, WapAsync(connectionRequestController.acceptConnection));

router.post("/connectionrequest/:id/reject", isloggedin, WapAsync(connectionRequestController.rejectConnection));

module.exports = router;
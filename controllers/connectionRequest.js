const ConnectionRequest = require("../models/ConnectionRequest");
const {ExpressError} = require("../middlewares");

module.exports.acceptConnection = async (req, res,next) => {
  try {
    const request = await ConnectionRequest.findById(req.params.requestId).populate("startup");
    if (!request) return res.status(404).send("request not found.");
    if (request.startup.submittedBy.toString() !== req.user.id.toString()) return res.status(401).send("you are not allowed");

    request.connectionStatus = "accepted";
    await request.save();

    return res.status(200).redirect("/investorconnections");
    console.log(request);
  } catch (err) {
    console.error("Error: ", err);
    return next(new ExpressError(err.status || 500, err));
  }
};

module.exports.rejectConnection = async (req, res,next) => {
  try {
    console.log("rejected");
    const request = await ConnectionRequest.findById(req.params.id).populate("startup");

    if (!request) {
      return res.status(404).send("Request not found.");
    }
    if (request.startup.submittedBy.toString() !== req.user.id) {
      return res.status(403).send("You are not allowed to respond to this request.");
    }

    request.connectionStatus = "rejected";
    await request.save();
    res.redirect("/investorconnections");
  } catch (err) {
    console.error("Error in reject request:", err);
    return next(new ExpressError(err.status || 500, err));
  }
};
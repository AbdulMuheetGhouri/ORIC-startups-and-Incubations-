const Message = require("../models/Messages");
const ConnectionRequest = require("../models/ConnectionRequest");
const Startup = require("../models/Startup");
const {ExpressError}  = require("../middlewares");
const User = require("../models/User");

module.exports.chatRequest = async (req, res,next) => {
  try {
    let { requestId } = req.params;

    const messages = await Message.find({
      connectionRequest: requestId
    })
      .sort({ createdAt: 1 });

    const request = await ConnectionRequest.findById(requestId)
      .populate("investor")
      .populate("startup");

    if (!request || request.connectionStatus !== "accepted") {
      return res.status(403).send("This chat session is not active or unauthorized.");
    }

    res.render("chat", {
      request,
      currentUser: {
        id: req.user.id, 
        email: req.user.email,
        role: req.user.role
      },
      messages
    });

  } catch (err) {
    console.error("Chat page error:", err);
    return next(new ExpressError(err.status || 500, err));
  }
};

module.exports.connectStartup = async (req, res,next) => {
  let startup = await Startup.findById(req.params.startupId);
  let startupApplicant = await Startup.findById(req.params.startupId).populate("submittedBy");
  let user = await User.findOne({_id: req.user.id});
  let existingRequest = await ConnectionRequest.findOne({ investor: user.id, startup: startup._id });

  try {
    if (user.role !== "investor") return res.status(401).send("connection can be sent by the investors only.");
    if (!startup) return res.status(404).send("startup not found.");
    if (startup.status !== "approved") return res.status(401).send("Connections can only be sent to Approved startups.");
    if (existingRequest) return res.send("Already Request was sent to this startup");

    let startupconnection = await ConnectionRequest.create({
      investor: user._id,
      startup: startup._id
    });

    return res.redirect("/browseStartups");

  } catch (err) {
    console.error(err);
    return next(new ExpressError(err.status || 500, err));
  }
};
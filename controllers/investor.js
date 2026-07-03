const ConnectionRequest = require("../models/ConnectionRequest");
const Startup = require("../models/Startup");
const User = require("../models/User");
const {ExpressError} = require("../middlewares");


module.exports.renderInvestorDashboard = async (req, res, next) => {
  const user = await User.findOne({_id:req.user.id});

  try {
    if (!user) return res.status(404).send("user not found");
    if (user.role !== "investor") return res.status(401).send("cannot access this page.");

    let totalRequests = await ConnectionRequest.countDocuments({ investor: user._id });

    let pendingrequests = await ConnectionRequest.countDocuments({ investor: user._id, connectionStatus: "pending" });

    let approvedrequests = await ConnectionRequest.countDocuments({ investor: user._id, connectionStatus: "accepted" });

    let recentRequests = await ConnectionRequest.find({ investor: req.user.id }).populate("startup").sort({ createdAt: -1 }).limit(3);

    return res.render("investorDashboard", { user, totalRequests, approvedrequests, pendingrequests, recentRequests });
  } catch (err) {
    console.error(err);
    return next(new ExpressError(err.status || 500, err));
  }
};

module.exports.browseStartup = async (req, res, next) => {
  try {
    const approvedStartups = await Startup.find({ status: "approved" }).populate("submittedBy");
    console.log(approvedStartups);
    return res.render("Investor/browseStartups", { approvedStartups });

  }
  catch (err) {
    console.log("something went wrong in browsestartups: ",err);
    return next(new ExpressError(err.status || 500, err));
  }
};

module.exports.myRequests = async (req, res,next) => {
  try {
    let requests = await ConnectionRequest.find({ investor: req.user.id }).populate("startup");
    res.render("Investor/myrequests", { requests });

  } catch (err) {
    console.error("Error: ", err);
        return next(new ExpressError(err.status || 500, err));
  }
};
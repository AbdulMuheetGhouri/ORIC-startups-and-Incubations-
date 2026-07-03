const Startup = require("../models/Startup");
const User = require("../models/User");
const ConnectionRequest = require("../models/ConnectionRequest");
const { ExpressError } = require("../middlewares");
const mongoose = require("mongoose");

module.exports.dashboard = async (req, res, next) => {
  try {

    const userId = new mongoose.Types.ObjectId(req.user.id);
    
    const latestStartup = await Startup.findOne({ submittedBy: userId }).sort({ createdAt: -1 });
    const user = await User.findById(userId);


    const totalApplications = await Startup.countDocuments({ submittedBy: userId });
    const myStartups = await Startup.find({ submittedBy: userId });
    const myStartupIds = myStartups.map((s) => s._id);

    const totalrequests = await ConnectionRequest.countDocuments({ startup: { $in: myStartupIds } });
    const recentInvestorRequests = await ConnectionRequest.find({ startup: { $in: myStartupIds } }).populate("investor").populate("startup").limit(3);
    

    res.render("dashboard", { latestStartup, totalApplications, user, totalrequests, recentInvestorRequests });
  }
  catch (err) {
    console.log("something went wrong in dashboard: ", err);
    return next(new ExpressError(err.status || 500, err));
  }
}

module.exports.myApplications = async (req, res, next) => {
  try {
    const myStartups = await Startup.find({ submittedBy: req.user.id }).sort({ createdAt: -1 });
    res.render("startupApplication/myApplications", { myStartups });
  } catch (err) {
    console.error("Error in /myapplications:", err);
    return next(new ExpressError(err.status || 500, err));
  }
};
module.exports.investorConnections = async (req, res, next) => {
  try {
    const myStartups = await Startup.find({ submittedBy: req.user.id });
    const myStartupIds = myStartups.map((s) => s._id);

    const requests = await ConnectionRequest.find({ startup: { $in: myStartupIds } }).populate("startup").populate("investor");
    return res.render("Investor/investorconnections", { requests });
  }
  catch (err) {
    console.log("something went wrong in investorconnections: ", err);
    return next(new ExpressError(err.status || 500, err));
  }
};
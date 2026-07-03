const User = require("../models/User");
const feedback = require("../models/Feedback");
const { ExpressError } = require("../middlewares");

module.exports.getFeedback = async (req, res,next) => {

  try {
    const user = await User.findOne({_id: req.user.id});
    const myFeedback = await feedback.find({ feedbackBy: req.user.id });
    console.log(user);
    return res.render("feedback", { user, myFeedback });
  }
  catch (err) {
    console.log("something went wrong in getfeedback: ", err);
    return next(new ExpressError(err.status || 500, err));
  }

};
module.exports.postFeedback = async (req, res,next) => {
  try {
    const { category, feedbackDescription } = req.body;
    await feedback.create({
      category, feedbackDescription,
      feedbackBy: req.user.id
    });
    return res.redirect("/feedback");
  }
  catch (err) {
    console.error("something went wrong in feedback, ", err);
    return next(new ExpressError(err.status || 500, err));
  }
};
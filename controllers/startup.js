const ConnectionRequest = require("../models/ConnectionRequest");
const feedback = require("../models/Feedback");
const Startup = require("../models/Startup");
const User = require("../models/User");
const {ExpressError} = require("../middlewares");



module.exports.renderStartupRegister = (req, res) => {
  res.render("startupApplication/startupregister");
};

module.exports.startupRegister = async (req, res,next) => {
  console.log("POST /startupregister: ", req.user);
  try {

    if (!req.user.id) {
      throw new Error("Please register or login.");
      return res.redirect("/");
    }

    let { title, abstract, description, level } = req.body;
    console.log(title, abstract, description, level);

    let newStartup = new Startup({
      title, abstract, description, level,
      submittedBy: req.user.id
    });

    await newStartup.save();

    return res.redirect("/dashboard");
    

  }
  catch (err) {
    console.error(err);
        return next(new ExpressError(err.status || 500, err));
  }
};

module.exports.renderStartupUpdate = async (req, res,next) => {
  try{const startup = await Startup.findById(req.params.id);

  if (!startup) {
    return res.status(404).send("Application not found");
  }
  if (startup.submittedBy.toString() !== req.user.id.toString()) {
    return res.status(403).send("You are not allowed to edit this application.");
  }
  if (startup.status !== "pending") {
    return res.status(400).send("Approved or rejected applications can no longer be edited.");
  }

  res.render("startupApplication/startupUpdate", { startup });}
  catch(err){
    console.log("something went wrong in startupdate: ",err);
            return next(new ExpressError(err.status || 500, err));
  }
}

module.exports.startupUpdate = async (req, res,next) => {
  try {
    const startup = await Startup.findById(req.params.id);

    if (!startup) {
      return res.status(404).send("Application not found.");
    }

    // ownership check — only the original submitter can edit
    if (startup.submittedBy.toString() !== req.user.id) {
      return res.status(403).send("You are not allowed to edit this application.");
    }

    if (startup.status !== "pending") {
      return res.status(400).send("Approved or rejected applications can no longer be edited.");
    }

    const { title, abstract, description, level } = req.body;
    startup.title = title;
    startup.abstract = abstract;
    startup.description = description;
    startup.level = level;

    await startup.save();
    res.redirect(303,"/myapplications");
  } catch (err) {
    console.error("Error in PUT /startup/:id:", err);
        return next(new ExpressError(err.status || 500, err));
  }
};

module.exports.startupDestroy = async (req, res,next) => {
  try {
    const startup = await Startup.findById(req.params.id);

    if (!startup) {
      return res.status(404).send("Application not found.");
    }

    if (startup.submittedBy.toString() !== req.user.id) {
      return res.status(403).send("You are not allowed to delete this application.");
    }

    await Startup.findByIdAndDelete(req.params.id);
    res.redirect("/myapplications");
  } catch (err) {
    console.error("Error in DELETE /startup/:id:", err);
        return next(new ExpressError(err.status || 500, err));
  }
};

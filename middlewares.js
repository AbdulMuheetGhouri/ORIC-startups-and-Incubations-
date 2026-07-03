const jwt = require("jsonwebtoken");
const joi = require("joi");
const userJoiSchema = require("./validations/UserJoi");
const feedbackJoiSchema = require("./validations/FeedbackJoi");
const startupJoiSchema = require("./validations/StartupJoi");
const MessagesJoiSchema = require("./validations/MessagesJoi");
const User = require("./models/User");

class ExpressError extends Error {
  constructor(status, message) {
    super();
    this.status = status;
    this.message = message;
  }
}

const WapAsync = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch((err) => {
      return next(err);
    })
  }
}


async function isloggedin(req, res, next) {
  if (!req.cookies.token || req.cookies.token === undefined) {
    req.session.redirectURL = req.originalUrl;
    return res.redirect("/login");

  }
  try {
    let user = jwt.verify(req.cookies.token, process.env.JWT_SECRET);
    if (!user) return res.status(404).send("user not found.");
    req.user = user;
    next();
  } catch (err) {
    console.error(err);
    return res.status(401).send("Invalid or expired token.");
  }
};



const validateUser = (req, res, next) => {
  console.log(req.body);

  let { error, value } = userJoiSchema.validate(req.body, { stripUnknown: true });
  if (error) {
    console.log(error.details);
    return res.send(error.message);
    // console.error("Error: ", error);
    // return res.send(error.message);
  }

  next();
};
const validateFeedback = (req, res, next) => {

  let { error, value } = feedbackJoiSchema.validate(req.body, { stripUnknown: true });
  if (error) {
    console.log("Error: ", error);
    console.error(error);
    return res.send(error.message);
  }
  next();
}

const validateStartup = (req, res, next) => {

  let { error, value } = startupJoiSchema.validate(req.body, { stripUnknown: true });
  if (error) {
    console.error("error: ", error);
    return res.send(error.message);
  }
  next();
}
const validateMessage = (req, res, next) => {
  let { error, value } = MessagesJoiSchema.validate(req.body, { stripUnknown: true });
  if (error) {
    console.error("Error: ", error);
    return res.send(error.message);
  }
  next();
}

module.exports = { isloggedin, ExpressError, WapAsync, validateUser, validateFeedback, validateStartup, validateMessage };
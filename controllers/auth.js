const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { ExpressError } = require("../middlewares");

module.exports.renderLogin = (req, res) => { return res.render("login") };
module.exports.login = async (req, res, next) => {
  let defaultredirect;

  try {
    let { email, password } = req.body;
    if (email.trim() === "" || password.trim() === "" || !email || !password) {
      return res.send("please write your email and password");
    }
    let user = await User.findOne({ email });

    if (!user) return res.status(404).send("user not found..");

    let result = await bcrypt.compare(password, user.password);

    if (!result) {
      return res.send("incorrect password or email");
    }
    let token = jwt.sign({ email, role: user.role, id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.cookie("token", token, { maxAge: 1 * 1000 * 60 * 60 * 24 * 7, httpOnly: true });

    if (user.role === "investor") {
      defaultredirect = "/investordashboard";
    } else if (user.role === "student") {
      defaultredirect = "/dashboard";
    }

    req.redirectUrl = req.session.redirectURL || defaultredirect;

    delete req.session.redirectURL;


    return res.redirect(req.redirectUrl);
  } catch (err) {
    console.error(err);
    return next(new ExpressError(err.status || 500, err));
  }
}

module.exports.logout = (req, res, next) => {
  try {
    if (req.cookies.token) {
      res.clearCookie("token", { maxAge: 1 * 1000 * 60 * 60 * 24 * 7, httpOnly: true });
    }
    return res.redirect("/login");
  } catch (err) {
    console.error(err);
    return next(new ExpressError(err.status || 500, err));
  }
};
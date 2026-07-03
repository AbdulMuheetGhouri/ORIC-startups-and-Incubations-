const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {ExpressError}  = require("../middlewares");

module.exports.form = (req, res) => {
  res.render("generalizeForm");
};
module.exports.register =  async (req, res,next) => {
  try {
    const { fullName, email, username, role, password, companyName, orgEmail, location, website } = req.body;

    let newUser = await User.findOne({email});
    
    
    if(newUser){
      return next(new ExpressError(409,"user already exist with this email.\nplease login."));
    }
    let existusername = await User.findOne({username});
    if(existusername){
      return next(new ExpressError(409,"username already taken, please use another username.."));
    }
    const hashedPassword = await bcrypt.hash(password, 10);

     newUser = new User({
      fullName,
      email,
      username,
      role,
      password: hashedPassword,
      // Only attach investor fields if role is investor
      ...(role === "investor" && { companyName, orgEmail, location, website }),
    });

    await newUser.save();
    req.user = newUser;

    let token = jwt.sign({ email, role, id: newUser._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.cookie("token", token, { maxAge: 1 * 1000 * 60 * 60 * 24 * 7, httpOnly: true });

    if (role === "student") return res.redirect("/dashboard");
    if (role === "investor") return res.redirect("/investordashboard");
    if (role === "faculty") return res.render("OridDashboard");
  } catch (err) {
    console.error(err);
    return next(new ExpressError(err.status || 500, err));
  }
};
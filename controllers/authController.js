const User = require("../models/userModel.js");
const { promisify } = require("util");
const JWT = require("jsonwebtoken");
const AppError = require("../utils/appError.js");
const jwtToken = (id) => {
  return JWT.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES,
  });
};

exports.signup = async (req, res, next) => {
  try {
    const newUser = await User.create(req.body);
    const token = jwtToken(newUser._id);

    res.status(200).json({
      status: "success",
      token,
      data: {
        newUser,
      },
    });
  } catch (err) {
    console.log("SIGNUP ERROR:", err);
    res.status(400).json({
      status: "fail",
      err,
    });
  }
};

exports.login = async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new AppError("Please provide email and password", 400));
  }

  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.correctPassword(password, user.password))) {
    return next(new AppError("Incorrect mail or password"));
  }

  const token = jwtToken(user._id);
  res.status(200).json({
    status: "success",
    token: token,
  });
};

exports.protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization ||
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return next(new AppError("You are not loggedin ! Please login", 401));
  }

  const decoded = await promisify(JWT.verify)(
    token,
    process.env.JWT_SECRET,
    () => {}
  );

  const freshUser = await User.findById(decoded.id);

  if (!freshUser) {
    return next(new AppError("User belonging to this token doest exist", 404));
  }

  req.user = freshUser;
  next();
};

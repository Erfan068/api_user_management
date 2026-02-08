const User = require("../models/User");
const ApiResponse = require("../utils/apiResponse");

exports.createUser = async (req, res, next) => {
  try {
    const { username, email, password } = req.body; //
    const user = await User.create({ username, email, password });
    res
      .status(201)
      .json(new ApiResponse(201, user, "User created successfully"));
  } catch (err) {
    next(err);
  }
};

exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    res
      .status(200)
      .json(new ApiResponse(200, users, "Users fetched successfully"));
  } catch (err) {
    next(err);
  }
};

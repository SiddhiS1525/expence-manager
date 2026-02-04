const User = require("../models/User");

exports.getMe = async (req, res) => {
  const user = await User.findById(req.user).select("-password");
  res.json(user);
};

exports.updateMe = async (req, res) => {
  const { name } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user,
    { name },
    { new: true }
  ).select("-password");

  res.json(user);
};

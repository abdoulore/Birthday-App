const User = require("../models/user");

exports.registerUser = async (req, res) => {
  const { username, email, dob } = req.body;

  try {
    const user = new User({
      username,
      email: email.toLowerCase(),
      dob,
    });

    await user.save();

    res.json({ success: true });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: "Email already exists" });
    }
    res.status(500).json({ error: "Server error" });
  }
};

exports.getUsers = async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json(users);
};

exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ success: true });
};
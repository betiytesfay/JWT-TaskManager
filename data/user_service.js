const bcrypt = require('bcryptjs');
const User = require('../models/user.js');

async function createUser(username, password) {
  const hash = await bcrypt.hash(password, 10);
  const count = await User.countDocuments();
  const role = count === 0 ? "admin" : "user";

  const user = new User({ username, password: hash, role });
  return await user.save();
}

async function findUserByName(username) {
  return await User.findOne({ username });
}

async function promoteUser(userId) {
  return await User.findByIdAndUpdate(userId, { role: "admin" }, { new: true });
}

module.exports = {
  createUser,
  findUserByName,
  promoteUser,
};

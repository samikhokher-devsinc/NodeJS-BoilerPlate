const User = require("../models/User");
const entityCountService = require("./entityCountService");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "change-me-in-production";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

exports.createUser = async (userData) => {
  const existing = await User.findOne({ $or: [{ username: userData.username }, { email: userData.email }] });
  if (existing) {
    const field = existing.username === userData.username ? 'username' : 'email';
    const err = new Error(`${field} already in use`);
    err.status = 409;
    throw err;
  }

  const user = new User(userData);
  const saved = await user.save();
  try {
    if (saved.role === 'instructor' && saved.department_id) {
      await entityCountService.increment('Instructors', 'department', saved.department_id, 1);
    }
    else if (saved.role === 'student' && saved.department_id) {
      await entityCountService.increment('Registered student', 'department', saved.department_id, 1);
    }
  } catch (err) {
    console.error('Failed to increment instructor count:', err.message || err);
  }
  const userObj = saved.toObject ? saved.toObject() : JSON.parse(JSON.stringify(saved));
  delete userObj.password;
  delete userObj.__v;
  userObj.id = userObj._id;

  const token = jwt.sign({ id: saved._id, username: saved.username }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  return { user: userObj, token };
};

exports.getUsers = async () => {
  return await User.find();
};

exports.getUserById = async (id) => {
  return await User.findById(id);
};

exports.deleteUser = async (id) => {
  const result = await User.findByIdAndDelete(id);
  if (result) {
    try {
      if (result.role === 'instructor' && result.department_id) {
        await entityCountService.decrement('Instructors', 'department', result.department_id, 1);
      }
    } catch (err) {
      console.error('Failed to decrement instructor count:', err.message || err);
    }
  }
  return result !== null;
};

exports.authenticateUser = async (usernameOrEmail, password) => {
  const user = await User.findOne({ $or: [{ username: usernameOrEmail }, { email: usernameOrEmail }] });
  if (!user) return null;

  const match = await user.comparePassword(password);
  if (!match) return null;

  // sanitize user before returning
  const userObj = user.toObject ? user.toObject() : JSON.parse(JSON.stringify(user));
  delete userObj.password;
  delete userObj.__v;
  userObj.id = userObj._id;

  const token = jwt.sign({ id: user._id, username: user.username }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  return { user: userObj, token };
};
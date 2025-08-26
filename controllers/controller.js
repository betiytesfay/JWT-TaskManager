const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const {
  createUser,
  findUserByName,
  promoteUser,
} = require('../data/user_service.js');
const {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  getTasksByUserId,
  updateTask,
} = require('../data/task_service.js');

const JWT_SECRET = process.env.JWT_SECRET;
console.log("JWT_SECRET in controller:", process.env.JWT_SECRET);

async function register(req, res, next) {
  try {
    const { username, password } = req.body;
    if (await findUserByName(username)) {
      return res.status(400).json({ error: "username already exists!" });
    }
    const user = await createUser(username, password);
    res.status(201).json({
      message: "user registerd successfully!",
      user: { id: user._id, username: user.username, role: user.role },
    });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { username, password } = req.body;
    const user = await findUserByName(username);

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: "InValid credentials!" });
    }

    const token = jwt.sign(
      { id: user._id.toString(), name: user.username, userRole: user.role },
      process.env.JWT_SECRET,  // read dynamically here
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );


    res.json({ token });
  } catch (err) {
    next(err);
  }
}

async function promote(req, res, next) {
  try {
    const update = await promoteUser(req.params.id);
    if (!update) {
      return res.status(404).json({ error: "User Not Found!" });
    }
    res.json({ message: "User Promoted To Admin", user: update });
  } catch (err) {
    next(err);
  }
}

async function addTaskCtrl(req, res, next) {
  try {

    const newTask = {
      ...req.body,
      createdBy: req.user.id,
    };

    const result = await createTask(newTask);
    res.status(201).json({
      message: "Task created successfully!",
      result,
    });
  } catch (err) {
    next(err);
  }
}


async function getAllTasksCtrl(req, res, next) {
  try {
    res.json(await getTasks());
  } catch (err) {
    next(err);
  }
}

async function getOneTaskCtrl(req, res, next) {
  try {
    const task = await getTaskById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: "Task Not Found!" });
    }
    res.json(task);
  } catch (err) {
    next(err);
  }
}

async function updateTaskCtrl(req, res, next) {
  try {
    const task = await updateTask(req.params.id, req.body);
    if (!task) return res.status(404).json({ error: "task not found!" });
    res.json(task);
  } catch (err) {
    next(err);
  }
}

async function deleteTaskCtrl(req, res, next) {
  try {
    const task = await deleteTask(req.params.id);
    if (!task) return res.status(404).json({ error: "task not found!" });
    res.json({ message: "task deleted successfully!" });
  } catch (err) {
    next(err);
  }
}



async function getUserTasksCtrl(req, res, next) {
  try {
    const userId = req.user.id;
    const tasks = await getTasksByUserId(userId);

    res.json({
      message: "Tasks retrieved successfully",
      count: tasks.length,
      tasks,
    });
  } catch (err) {
    next(err);
  }
}

async function getAdminCreatedTasksCtrl(req, res, next) {
  try {
    const adminId = req.user.id;
    const tasks = await getTasksAssignedByAdmin(adminId);

    res.json({
      message: "Tasks created by admin retrieved successfully",
      count: tasks.length,
      tasks,
    });
  } catch (err) {
    next(err);
  }
}
module.exports = {
  register,
  login,
  promote,
  addTaskCtrl,
  getAllTasksCtrl,
  getOneTaskCtrl,
  updateTaskCtrl,
  deleteTaskCtrl,
  getUserTasksCtrl,
  getAdminCreatedTasksCtrl
};

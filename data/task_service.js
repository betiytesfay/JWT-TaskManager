const Task = require('../models/task.js');

async function createTask(taskdata) {
  try {
    const task = new Task(taskdata);
    return await task.save();
  } catch (err) {
    throw err;
  }
}

async function getTasks() {
  return await Task.find();
}

async function getTaskById(id) {
  return await Task.findById(id);
}

async function updateTask(id, updatedData) {
  return await Task.findByIdAndUpdate(id, updatedData, { new: true });
}

async function deleteTask(id) {
  return await Task.findByIdAndDelete(id);
}

async function getTasksByUserId(userId) {
  return await Task.find({ assignedTo: userId })
    .populate("assignedTo", "username email")
    .populate("createdBy", "username");
}

async function getTasksAssignedByAdmin(adminId) {
  return await Task.find({ createdBy: adminId })
    .populate("assignedTo", "username email")
    .populate("createdBy", "username");
}

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTasksByUserId,
  getTasksAssignedByAdmin
};

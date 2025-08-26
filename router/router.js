const express = require('express');
const {
  addTaskCtrl,
  deleteTaskCtrl,
  getAdminCreatedTasksCtrl,
  getOneTaskCtrl,
  getAllTasksCtrl,
  getUserTasksCtrl,
  login,
  promote,
  register,
  updateTaskCtrl,
} = require('../controllers/controller.js');
const { authenticate, requireRole } = require('../middleware/auth_middleware.js');

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/promote/:id", authenticate, requireRole("admin"), promote);

router.get("/user/tasks", authenticate, getUserTasksCtrl);
router.get("/tasks", authenticate, getAllTasksCtrl);
router.get("/tasks/:id", authenticate, getOneTaskCtrl);
router.post("/tasks", authenticate, requireRole("admin"), addTaskCtrl);
router.put("/tasks/:id", authenticate, requireRole("admin"), updateTaskCtrl);
router.delete("/tasks/:id", authenticate, requireRole("admin"), deleteTaskCtrl);
router.get(
  "/admin/tasks",
  authenticate,
  requireRole("admin"),
  getAdminCreatedTasksCtrl
);


module.exports = router;
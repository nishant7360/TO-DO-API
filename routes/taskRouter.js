const express = require("express");
const taskController = require("../controllers/taskController.js");
const authController = require("../controllers/authController.js");

const router = express.Router();

router
  .route("/")
  .post(authController.protect, taskController.createTask)
  .get(authController.protect, taskController.getAllTaks);

router
  .route("/:id")
  .get(authController.protect, taskController.getTask)
  .patch(authController.protect, taskController.updateTask)
  .delete(authController.protect, taskController.deleteTask );

module.exports = router;

const Task = require("../models/taskModel.js");
const AppError = require("../utils/appError.js");
exports.createTask = async (req, res, next) => {
  try {
    req.body.userID = req.user.id;
    const newTask = await Task.create(req.body);

    res.status(200).json({
      status: "success",
      data: {
        newTask,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      err,
    });
  }
};

exports.getAllTaks = async (req, res, next) => {
  try {
    const filter = { userID: req.user.id };

    if (req.query.status) {
      filter.status = req.query.status;
    }

    const tasks = await Task.find(filter);

    if (tasks.lenght === 0) {
      return next(
        new AppError("User with this id does not have any taks", 404)
      );
    }

    res.status(200).json({
      status: "success",
      total_tasks: tasks.length,
      tasks: {
        tasks,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      err,
    });
  }
};

exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return next(new AppError("Task with this id doest exist", 404));
    }

    res.status(200).json({
      status: "success",
      data: {
        task,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      err,
    });
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedTask) {
      return next(new AppError("There is no task with this id", 401));
    }

    res.status(200).json({
      status: "success",
      updated_task: {
        updatedTask,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      err,
    });
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.status(200).json({
      status: "sucess",
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
    });
  }
};

exports.getTaskByStatus = async (req, res, next) => {
  const tasks = await Tasks.find;
};

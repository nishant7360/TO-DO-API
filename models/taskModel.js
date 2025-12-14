const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "A task must have a title"],
  },
  description: {
    type: String,
    require: [true, "A task must have a description"],
  },
  status: {
    type: String,
    enum: ["completed", "pending"],
    require: [true, "A task must have a competion status"],
  },
  userID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Task = mongoose.model("Tasks", taskSchema);

module.exports = Task;

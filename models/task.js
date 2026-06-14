const mongoose = require("mongoose");

// Task Schema (structure of a task in database)
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    status: {
      type: String,
      default: "Pending"
    }
  },
  {
    timestamps: true
  }
);

// Create model from schema
const Task = mongoose.model("Task", taskSchema);

module.exports = Task;
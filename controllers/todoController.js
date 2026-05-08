const Todo = require("../models/Todo");

// @desc    Create a new To-Do
// @route   POST /api/todos
exports.createTodo = async (req, res) => {
  try {
    const { title, completed } = req.body;

    const todo = await Todo.create({
      title,
      completed: completed || false,
      user: req.user._id, // This links the task to the logged-in user!
    });

    res.status(201).json({ success: true, message: "To-Do created successfully", data: { todo } });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

// @desc    Get all To-Dos for the logged-in user
// @route   GET /api/todos
exports.getTodos = async (req, res) => {
  try {
    // Only find tasks where the user ID matches the logged-in user
    const todos = await Todo.find({ user: req.user._id });
    
    res.status(200).json({ success: true, message: "To-Dos fetched successfully", data: { count: todos.length, todos } });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

// @desc    Update a To-Do
// @route   PUT /api/todos/:id
exports.updateTodo = async (req, res) => {
  try {
    let todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ success: false, message: "To-Do not found" });
    }

    // Make sure the logged-in user actually owns this task
    if (todo.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: "User not authorized to update this task" });
    }

    todo = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });

    res.status(200).json({ success: true, message: "To-Do updated successfully", data: { todo } });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

// @desc    Delete a To-Do
// @route   DELETE /api/todos/:id
exports.deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ success: false, message: "To-Do not found" });
    }

    // Make sure the logged-in user actually owns this task
    if (todo.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: "User not authorized to delete this task" });
    }

    await todo.deleteOne();

    res.status(200).json({ success: true, message: "To-Do deleted successfully", data: { todo } });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};
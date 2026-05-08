const express = require("express");
const { createTodo, getTodos, updateTodo, deleteTodo } = require("../controllers/todoController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Notice how we put 'protect' before every function! 
// If 'protect' fails, the rest of the code doesn't run.
router.route("/").post(protect, createTodo).get(protect, getTodos);
router.route("/:id").put(protect, updateTodo).delete(protect, deleteTodo);

module.exports = router;
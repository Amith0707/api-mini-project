const express = require('express');
const router = express.Router();

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

const { protect } = require('../middleware/authMiddleware');

/**
 * @route   POST /api/tasks
 * @desc    Create a task
 * @access  Private
 */
router.post('/', protect, createTask);

/**
 * @route   GET /api/tasks
 * @desc    Get logged-in user's tasks
 * @access  Private
 */
router.get('/', protect, getTasks);

/**
 * @route   PUT /api/tasks/:id
 * @desc    Update a task
 * @access  Private
 */
router.put('/:id', protect, updateTask);

/**
 * @route   DELETE /api/tasks/:id
 * @desc    Delete a task
 * @access  Private
 */
router.delete('/:id', protect, deleteTask);

module.exports = router;
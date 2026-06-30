import { validationResult } from "express-validator";
import Todo from "../models/Todo.js";

// GET /api/todos
// Supports optional filtering: ?status=active|completed and ?search=text
export const getTodos = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const query = { user: req.user._id };

    if (status === "active") query.completed = false;
    if (status === "completed") query.completed = true;
    if (search) query.title = { $regex: search, $options: "i" };

    const todos = await Todo.find(query).sort({ createdAt: -1 });
    res.json(todos);
  } catch (error) {
    next(error);
  }
};

// GET /api/todos/:id
export const getTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });
    if (!todo) return res.status(404).json({ message: "Todo not found" });
    res.json(todo);
  } catch (error) {
    next(error);
  }
};

// POST /api/todos
export const createTodo = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const { title, description, priority, dueDate } = req.body;
    const todo = await Todo.create({
      user: req.user._id,
      title,
      description,
      priority,
      dueDate: dueDate || null,
    });

    res.status(201).json(todo);
  } catch (error) {
    next(error);
  }
};

// PUT /api/todos/:id
export const updateTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });
    if (!todo) return res.status(404).json({ message: "Todo not found" });

    // Only update fields that were actually sent.
    const fields = ["title", "description", "completed", "priority", "dueDate"];
    for (const field of fields) {
      if (req.body[field] !== undefined) todo[field] = req.body[field];
    }

    const updated = await todo.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/todos/:id
export const deleteTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!todo) return res.status(404).json({ message: "Todo not found" });
    res.json({ message: "Todo deleted", id: req.params.id });
  } catch (error) {
    next(error);
  }
};

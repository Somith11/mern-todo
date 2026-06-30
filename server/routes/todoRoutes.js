import express from "express";
import { body } from "express-validator";
import {
  getTodos,
  getTodo,
  createTodo,
  updateTodo,
  deleteTodo,
} from "../controllers/todoController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Every todo route requires a valid token.
router.use(protect);

const titleValidation = [
  body("title").trim().notEmpty().withMessage("A title is required"),
];

router.route("/").get(getTodos).post(titleValidation, createTodo);

router
  .route("/:id")
  .get(getTodo)
  .put(updateTodo)
  .delete(deleteTodo);

export default router;

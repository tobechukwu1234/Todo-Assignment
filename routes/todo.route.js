import express from 'express';
import { createTodo, getAllTodos, updateTodo, deleteTodo } from '../controllers/todo.controller.js';

export const router = express.Router();

router.route("/").get(getAllTodos).post(createTodo);
router.route("/:id").put(updateTodo).delete(deleteTodo);
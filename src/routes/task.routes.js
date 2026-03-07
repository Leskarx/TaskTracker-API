import { Router } from "express"
import authMiddleware from "../middlewares/auth.middlewares.js";
import { createTask,getTasks,updateTask,deleteTask } from "../controllers/task.controller.js";

const router=Router();




router.post("/", authMiddleware, createTask)
router.get("/", authMiddleware, getTasks)
router.put("/:id", authMiddleware, updateTask)
router.delete("/:id", authMiddleware, deleteTask)

module.exports = router
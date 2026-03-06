import { Router } from "express";
import {deleteUser,getProfile} from "../controllers/user.controller.js"
import authMiddleware from "../middlewares/auth.middlewares.js";
import roleMiddleware from "../middlewares/role.middlewares.js";
const router=Router();
 
router.get("/me",authMiddleware,getProfile)
router.delete("/delete/:id",authMiddleware,roleMiddleware("ADMIN"),deleteUser) 

export default router
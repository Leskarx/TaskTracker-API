import { Router } from "express";
import {deleteUser} from "../controllers/user.controller.js"
const router=Router();
 

router.delete("/delete/:id",deleteUser) 

export default router
import prisma from "../config/prisma.js";
import ApiError from "../utils/ApiError.js";
async function createTask(req,res,next) {
    try {
        const {title, description}=req.body
        if (!title || typeof title !== "string" || title.trim() === "") {
            throw new ApiError("Title is required", 400)
          }
        const task = await prisma.task.create({
            data: {
                title: title.trim(),
              description,
              userId: req.user.userId
            }
          })
          return res.status(201).json({
            message:"Task created",
            task:task

          })
        
    } catch (error) {
        next(error)
        
    }
    
}

async function getTasks(req,res,next) {
    try {
        let tasks;
        if (req.user.role === "ADMIN") {
            tasks = await prisma.task.findMany({
                include: {
                    user: {
                      select: {
                        id: true,
                        email: true
                      }
                    }
                  }
            })     
          } else {     
            tasks = await prisma.task.findMany({
              where: { userId: req.user.userId }
            })      
          }
          return res.status(200).json({
            message: "Tasks fetched successfully",
            tasks
          })
   } catch (error) {
        next(error)       
    }
}

async function updateTask(req, res, next){
    try {
      const { id } = req.params
      if (!id || isNaN(Number(id))) {
        throw new ApiError("Invalid task id", 400)
      }
      const { title, description, status } = req.body
      const task = await prisma.task.updateMany({
        where: {
          id: Number(id),
          ...(req.user.role !== "ADMIN" && { userId: req.user.userId })
        },
        data: {
          title,
          description,
          status
        }
      })
  
      if (task.count === 0) {
        throw new ApiError("Task not found or unauthorized",404)
     
      }
  
      res.json({ message: "Task updated successfully" })
  
    } catch (error) {
      next(error)
    }
  }

  async function deleteTask(req, res, next){
    try {
      const { id } = req.params
      if (!id || isNaN(Number(id))) {
        throw new ApiError("Invalid id", 400)
      }
      const deleted = await prisma.task.deleteMany({
        where: {
          id: Number(id),
          ...(req.user.role !== "ADMIN" && { userId: req.user.userId })
        }
      })
  
      if (deleted.count === 0) {
        throw new ApiError("Task not found or unauthorized",404)
      }
  
      return res.json({ message: "Task deleted successfully" })
  
    } catch (error) {
      next(error)
    }
  }




export {
    createTask,
    getTasks,
    updateTask,
    deleteTask
}
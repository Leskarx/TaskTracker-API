import prisma from "../config/prisma.js"
import ApiError from "../utils/ApiError.js"

async function getProfile(req, res, next){
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true
      }
    })
    if (!user) {
      throw new ApiError("User not found", 404)
    }

    return res.status(200).json({
      message: "Profile fetched successfully",
      user
    })

  } catch (error) {
    next(error)
  }
}

async function getAllUsers(req, res, next){
  try {

    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true
      }
    })

    res.status(200).json({
      message: "Users fetched successfully",
      users
    })

  } catch (error) {
    next(error)
  }
}

const deleteUser = async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    if (isNaN(id)) {
      throw new ApiError("Invalid user id", 400)
    }
 
    
    if (id === req.user.userId) {
      throw new ApiError("Cannot delete yourself", 403)
    }
    const savedUser = await prisma.user.findUnique({
      where: { id }
    })
    if (!savedUser) {
      throw new ApiError("User not found", 404)
    }
    await prisma.user.delete({
      where: { id }
    })

    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    })

  } catch (error) {
    next(error)
  }
}
export {
    deleteUser,
    getProfile,
    getAllUsers
}
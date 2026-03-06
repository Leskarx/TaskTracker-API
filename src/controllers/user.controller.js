import prisma from "../config/prisma.js"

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

   return  res.json(user)

  } catch (error) {
    next(error)
  }
}

// exports.getAllUsers = async (req, res, next) => {
//   try {

//     const users = await prisma.user.findMany({
//       select: {
//         id: true,
//         email: true,
//         role: true,
//         createdAt: true
//       }
//     })

//     res.json(users)

//   } catch (error) {
//     next(error)
//   }
// }

const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params
    await prisma.user.delete({
      where: { id: Number(id) }
    })

    res.json({ message: "User deleted successfully" })

  } catch (error) {
    next(error)
  }
}
export {
    deleteUser,
    getProfile
}
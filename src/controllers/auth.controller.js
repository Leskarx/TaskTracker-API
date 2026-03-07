import prisma from "../config/prisma.js"
import ApiError from "../utils/ApiError.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

async function registerUser(req,res,next){
   
       try {
         const {email,password} =req.body;
         if(!email || !password){
           const error=new ApiError("email and password both are required",400)
        //    error.status = 400
          throw error
       
         }
         const existingUser = await prisma.user.findUnique({
            where: { email }
          })
          if(existingUser){
            throw new ApiError("User already exist",409)

          }
          const hashedPassword=await bcrypt.hash(password,10)
        //   console.log(hasedPassword);
        const savedUser = await prisma.user.create({
            data: {
              email,
              password: hashedPassword
            }
          })
          
 
         
        return res.status(201).json({
             message: "User registered successfully",
             user: {
                id: savedUser.id,
                email: savedUser.email
              }
           })
       } catch (error) {
        next(error)
        
       }
        

}

async function loginUser(req,res,next) {
    try {
      if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not defined");
      }
        const {email,password} =req.body;
         if(!email || !password){
           const error=new ApiError("email and password both are required",400)
        //    error.status = 400
          throw error
       
         }
         const savedUser=await prisma.user.findUnique(
            {where:{email}}
         )
         if(!savedUser){
            throw new ApiError("Invalid credentials",401)
         }
         const validPassword = await bcrypt.compare(password, savedUser.password)

         if (!validPassword) {
            throw new ApiError("Invalid credentials",401)
         }
         const token =jwt.sign( 
            { userId: savedUser.id, role: savedUser.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
  )
  return res.status(200).json({
    message:"login success",
    user: {
        id: savedUser.id,
        email: savedUser.email
      },
    token:token
  })


        
    } catch (error) {
        next(error)
        
    }
    
}
export {
    registerUser,
    loginUser
}
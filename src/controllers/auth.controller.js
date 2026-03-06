

async function registerUser(req,res,next){
   
       try {
         const {email,password} =req.body;
         if(!email || !password){
           const error=new Error("email and password are required")
           error.status = 400
          throw error
       
         }
 
         
         res.status(201).json({
             message: "User registered successfully"
           })
       } catch (error) {
        next(error)
        
       }
        

}
export {
    registerUser
}
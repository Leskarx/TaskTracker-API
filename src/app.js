import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.routes.js"
import errorMiddleware from "./middlewares/error.middlewares.js";
import userRouter from "./routes/user.routes.js"
import taskRouter from "./routes/task.routes.js"
const app = express();

app.use(cors());
app.use(express.json());

app.get("/health",(req,res)=>{
    return res.status(200).json({
        status:"ok"
    })
})

app.use("/auth",authRouter); 
app.use("/users",userRouter);
app.use("/tasks", taskRouter);


app.use(errorMiddleware)



export default app


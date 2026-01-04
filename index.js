import express from "express";
import connectDb from "./db.js";
import cors from "cors";
import expenseRoute from "./routes/expenseRoutes.js"
const app=express();
app.use(express.json());
app.use(cors())
connectDb();
app.use("/api/expense",expenseRoute);
const port=5000;
app.listen(port,()=>{
    console.log(`Server is running on port${port}`);
    
});
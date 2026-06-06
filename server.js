import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import  MainRouter from "./routes/main.route.js";
const app = express();

app.use(express.json())

dotenv.config();
app.use("/api/v1", MainRouter)
mongoose.connect(process.env.MONGODB_URL).then(()=> {
    console.log("Connection established with MONGO !")
    app.listen(5000, ()=> {
        console.log("Server is running on port 5000")
    })
}
).catch((err)=> {
    console.log("Connection Failed")
})
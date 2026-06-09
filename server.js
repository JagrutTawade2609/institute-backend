import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import  MainRouter from "./routes/main.route.js";
import cors from "cors"

const app = express();

app.use(express.json())
app.get("/", (req, res) => {
    res.send("Server running");
});
app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true
    })
);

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
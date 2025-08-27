import express from "express"
import mongoose from "mongoose"
import bodyParser from "body-parser"
import dotenv from "dotenv"
import route from "./routes/userRoutes.js"
import cors from "cors"
import Proute from "./routes/projectRoutes.js"
import Troute from "./routes/taskRoutes.js"
const app = express()
app.use(bodyParser.json())
dotenv.config()
app.use(cors())
const PORT = process.env.PORT || 7000
const MONGOURL = process.env.MONGO_URL

mongoose
    .connect(MONGOURL)
    .then(() => {
        console.log("DB connected Successfully")
        app.listen(PORT, () => {
            console.log(`server is running on port : ${PORT}`);
        })
    })
    .catch((error) => console.log(error))


    app.use("/api" , route)
    app.use("/api" , Proute)
    app.use("/api" , Troute)

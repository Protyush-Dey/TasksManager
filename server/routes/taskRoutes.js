import express from "express"
import { createTask , getAllTask , deleteTask ,updateTask} from "../controller/taskController.js"
const Troute = express.Router()
Troute.post("/task" , createTask)
 Troute.get("/tasks",getAllTask);
 Troute.delete("/delete/task/:id",deleteTask);
 Troute.put("/update/Task/:id" ,updateTask)



export default Troute
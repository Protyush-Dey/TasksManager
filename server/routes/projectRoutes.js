import express from "express"
import { createProject , deleteProject, getAllProject , updateProject} from "../controller/projectController.js"
const Proute = express.Router()
Proute.post("/project" , createProject)
Proute.get("/projects",getAllProject);
Proute.delete("/delete/project/:id",deleteProject);
Proute.put("/update/project/:id" ,updateProject)



export default Proute
import express from "express"
import { create, deleteUser, getAllUser, update } from "../controller/userController.js"
const route = express.Router()

route.post("/user" , create)
route.get("/users" , getAllUser)
route.put("/update/user/:id" ,update)
route.delete("/delete/user/:id" , deleteUser)


export default route
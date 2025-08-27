import axios from "axios";
const api = axios.create({
    baseURL : "http://localhost:2004/api"

})
export const getList = () => {
    return api.get("/users")
 }
 export const deletList = (id)=>{
    return api.delete(`/delete/user/${id}`)
 }
export const poststudentdata = (data) => {
    return api.post("/user", data)
}
 export const updateData  = (id , data)=>{
    return api.put(`/update/user/${id}` , data)
 }
 export const getProject = () => {
    return api.get("/projects")
 }
 export const deletProject = (id)=>{
    return api.delete(`/delete/project/${id}`)
 }
export const postProjectdata = (data) => {
    return api.post("/project", data)
}
 export const updateproject  = (id , data)=>{
    return api.put(`/update/project/${id}` , data)
 }
  export const getTask = () => {
    return api.get("/tasks")
 }
  export const deleteTask = (id)=>{
    return api.delete(`delete/task/${id}`)
 }

 export const postTasktdata = (data) => {
    return api.post("/task", data)
}
 export const updatetask  = (id , data)=>{
    return api.put(`/update/Task/${id}` , data)
 }

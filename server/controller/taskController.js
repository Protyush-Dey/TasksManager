import Tasks from "../model/taskModel.js"

export const createTask =async(req , res) => {
    try{
        const newtask = new Tasks(req.body)
        const {Taskname} = newtask;
        const  TaskExist = await Tasks.findOne({Taskname})
        if(TaskExist){
            return res.status(400).json({message : "Task Exist"})
        }
        const saveData =await newtask.save()
        res.status(200).json(saveData)
    }
    catch(error){
    res.status(500).json({errorMessage:error.message})
    }
}
export const getAllTask = async (req , res)=>{
    try{
        const userData = await Tasks.find()
        if(!userData || userData.lentgth ===0){
        return res.status(404).json({message: "User data not found"})
        }
        res.status(200).json(userData)
    }catch(error){
        res.status(500).json({errorMessage:error.message})
   
    }
}
export const deleteTask =async (req , res) => {
    try{
        const id = req.params.id
       const userExists = await Tasks.findById(id)
       if(!userExists){
        return res.status(404).json({message: "Project not found"})
       }
        await Tasks.findByIdAndDelete(id)
        res.status(200).json({message: "User deleted successfull"})
    }
    catch (error) {
        res.status(500).json({errorMessage:error.message})
    } 
}

export const updateTask = async (req , res) =>{
    try{
        const id = req.params.id
        const userExists = await Tasks.findById(id)
        if(!userExists){
            return res.status(404).json({message:"Task not found"})
        }
        await Tasks.findByIdAndUpdate(id ,req.body ,{
            new:true
        })
         res.status(200).json()(updatedData)
    }
    catch (error){
        res.status(500).json({errorMessage:error.message})
    }
}
import Projects from "../model/projectModel.js"
export const createProject =async (req , res) => {
    try{
        const newProject = new Projects(req.body)
        const {Projectname} = newProject;
        const projectExist = await Projects.findOne({Projectname})
        if(projectExist){
            return res.status(400).json({message : "project already exists."})
        }
        const saveData =await newProject.save()
        res.status(200).json(saveData)
    }catch(error){
        res.status(500).json({errorMessage:error.message})
    }
}

export const getAllProject = async (req , res)=>{
    try{
        const userData = await Projects.find().populate("task")
        if(!userData || userData.lentgth ===0){
        return res.status(404).json({message: "User data not found"})
        }
        res.status(200).json(userData)
    }catch(error){
        res.status(500).json({errorMessage:error.message})
   
    }
}

export const deleteProject =async (req , res) => {
    try{
        const id = req.params.id
       const userExists = await Projects.findById(id)
       if(!userExists){
        return res.status(404).json({message: "Project not found"})
       }
        await Projects.findByIdAndDelete(id)
        res.status(200).json({message: "User deleted successfull"})
    }
    catch (error) {
        res.status(500).json({errorMessage:error.message})
    } 
}


export const updateProject = async(req , res) => {
    try{
        const id =req.params.id
        const userExists = await Projects.findById(id)
       if(!userExists){
        return res.status(404).json({message: "User data not found"})
       }
       await Projects.findByIdAndUpdate(id , req.body ,{
        new:true
       })
       res.status(200).json()(updatedData)
    } catch (error) {
        res.status(500).json({errorMessage:error.message})
    }
}
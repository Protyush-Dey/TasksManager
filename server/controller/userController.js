import { model } from "mongoose";
import User from "../model/userModel.js"

export const create =async (req , res) => {
    try{
        const newUser = new User(req.body)
        const {email} = newUser;
        const userExist = await User.findOne({email})
        if(userExist){
            return res.status(400).json({message : "user already exists."})
        }
        const saveData =await newUser.save()
        res.status(200).json(saveData)
    }catch{
        res.status(500).json({errorMessage:error.message})
    }
}
export const getAllUser = async (req , res)=>{
    try{
        const userData = await User.find().populate({
            path:"project",
            populate:{
                path:"task",
                model:"Tasks"
            }
        })
        if(!userData || userData.lentgth ===0){
        return res.status(404).json({message: "User data not found"})
        }
        res.status(200).json(userData)
    }catch{
        res.status(500).json({errorMessage:error.message})
   
    }
}


export const update = async(req , res) => {
    try{
        const id =req.params.id
        const userExists = await User.findById(id)
       if(!userExists){
        return res.status(404).json({message: "User data not found"})
       }
       await User.findByIdAndUpdate(id , req.body ,{
        new:true
       })
       res.status(200).json()(updatedData)
    } catch (error) {
        res.status(500).json({errorMessage:error.message})
    }
}

export const deleteUser =async (req , res) => {
    try{
        const id = req.params.id
       const userExists = await User.findById(id)
       if(!userExists){
        return res.status(404).json({message: "User data not found"})
       }
        await User.findByIdAndDelete(id)
        res.status(200).json({message: "User deleted successfull"})
    }
    catch (error) {
        res.status(500).json({errorMessage:error.message})
    } 
}
import mongoose from "mongoose";
const userschema = new mongoose.Schema({
  roll: {
    type: Number,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  project:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Projects"
  }]
});
export default mongoose.model("Users" , userschema)

import mongoose from "mongoose";

const projectschema = new mongoose.Schema({
  Projectname: {
    type: String,
    required: true,
  },
  language: {
    type: Array,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  task:[{
      type:mongoose.Schema.Types.ObjectId,
      ref:"Tasks"
    }]
});

export default mongoose.model("Projects" , projectschema)
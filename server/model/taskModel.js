import mongoose from "mongoose";

const taskschema = new mongoose.Schema({
  Taskname: {
    type: String,
    required: true,
  },
  Description: {
    type: String,
    required: true,
  },
});

export default mongoose.model("Tasks" , taskschema)
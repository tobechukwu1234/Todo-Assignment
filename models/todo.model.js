import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema({
  list:{
    type: String,
    required: [true, "Content is required"],
  },
  status:{
    type: String,
    enum: ["pending", "completed"],
    default: "pending",
  },
  dateofcompletion: {
    type: String,
    required: [true, "Date of completion is required"],
  },
}, {timestamps: true});

const TodoModel = mongoose.model("Todo", todoSchema);
export default TodoModel;
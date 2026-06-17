import { Schema, model, models, Model } from "mongoose";

const todoListSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "The title is required"],
    },
    state: {
      type: String,
      enum: ["pending", "inProgress", "done"],
      default: "pending",
      required: [true, "The state is required"],
    },
    startDate: {
      type: Date,
      default: null,
    },
    endDate: {
      type: Date,
      default: null,
    },
  },
  { 
    timestamps: true,
    collection: "todos" 
  }
);

// If the model is already compiled, use it; otherwise compile it.
const Todolist = models.todos || model("todos", todoListSchema, "todos");

export default Todolist;

import { Schema, model, models, Types } from "mongoose";

const commentSchema = new Schema(
  {
    todoId: {
      type: Schema.Types.ObjectId,
      ref: "todos",
      required: [true, "todoId is required"],
    },
    content: {
      type: String,
      required: [true, "content is required"],
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false }, // only createdAt is required
    collection: "comments",
  }
);

const Comment = models.comments || model("comments", commentSchema, "comments");

export default Comment;

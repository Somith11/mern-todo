import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    // Every todo belongs to exactly one user. This is how we keep
    // each person's list private to them.
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "A title is required"],
      trim: true,
      maxlength: [200, "Title can't be longer than 200 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, "Description can't be longer than 1000 characters"],
      default: "",
    },
    completed: {
      type: Boolean,
      default: false,
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    dueDate: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

const Todo = mongoose.model("Todo", todoSchema);
export default Todo;

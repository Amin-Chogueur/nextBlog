import mongoose from "mongoose";
const Schema = mongoose.Schema;
const CategorySchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    posts: [
      {
        type: Schema.Types.ObjectId,
        ref: "Post",
      },
    ],
  },
  { timestamps: true },
);

export const Category =
  mongoose.models.Category || mongoose.model("Category", CategorySchema);

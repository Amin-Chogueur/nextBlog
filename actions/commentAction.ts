"use server";

import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/getCurrentUser";
import { Comment } from "@/models/commentModel";
import { Ttoken } from "@/types/token";
import { revalidatePath } from "next/cache";

export async function createCommentAction(formData: FormData) {
  const curentUser = (await getCurrentUser()) as Ttoken;
  if (!curentUser) {
    console.log("ypu have to login first ");
    return;
  }
  const user = curentUser.userId;
  const body = formData.get("body");
  const postId = formData.get("postId") as string;

  if (!body) {
    console.log("all field are required");
    return;
  }
  await connectDB();

  const newComment = await Comment.create({
    body,
    post: postId,
    user,
  });
  if (newComment) revalidatePath(`/posts/${postId}`);
  return;
}

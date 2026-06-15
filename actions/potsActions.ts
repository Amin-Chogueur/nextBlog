"use server";

import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/getCurrentUser";
import { Post } from "@/models/postModel";

import { Ttoken } from "@/types/token";
import { redirect } from "next/navigation";

export async function createNewPost(formdata: FormData) {
  const curentUser = (await getCurrentUser()) as Ttoken;
  if (!curentUser) {
    console.log("you have to login first ");
    return;
  }
  const user = curentUser.userId;
  const title = formdata.get("title");
  const body = formdata.get("body");
  const tag = formdata.get("tags")?.toString();
  const categories = formdata.getAll("categories");
  if (!title || !body || !tag || !categories) {
    console.log("all field are required");
    return;
  }
  await connectDB();
  const tags = tag.split(",");
  console.log({
    title,
    body,
    tags,
    categories,
    user,
  });
  const newPost = await Post.create({
    title,
    body,
    tags,
    categories,
    user,
  });
  if (newPost) redirect("/posts");
  return;
}

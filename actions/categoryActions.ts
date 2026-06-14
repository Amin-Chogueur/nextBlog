"use server";

import { connectDB } from "@/lib/db";
import { Category } from "@/models/categoryModel";
import { redirect } from "next/navigation";

export async function createNewCategory(formdata: FormData) {
  const title = formdata.get("title");

  if (!title) {
    console.log("all field are required");
    return;
  }
  connectDB();

  const newCategory = await Category.create({ title });
  if (newCategory) redirect("/posts/new");
  return;
}

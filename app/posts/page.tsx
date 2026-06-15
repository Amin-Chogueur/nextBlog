import NoPosts from "@/components/NoPosts";
import PostCard from "@/components/PostCard";
import { connectDB } from "@/lib/db";
import { Post } from "@/models/postModel";
import { User } from "@/models/userModel";
import { Category } from "@/models/categoryModel";
import { TPost } from "@/types/post";
import Link from "next/link";

export default async function Posts() {
  await connectDB();
  const posts = await Post.find()
    .populate({
      path: "user",
      model: User,
      select: "name  role -_id",
    })
    .populate({
      path: "categories",
      model: Category,
      select: "title -_id",
    })
    .lean();

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center  mb-8">
          {" "}
          <h1 className="text-4xl font-bold">Posts</h1>
          <Link
            href={"/posts/new"}
            className="text-lg  bg-white text-black p-2 rounded"
          >
            New Post
          </Link>
        </div>

        {!posts || posts.length === 0 ? (
          <NoPosts />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post: TPost) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

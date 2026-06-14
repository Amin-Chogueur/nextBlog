import { connectDB } from "@/lib/db";
import { Post } from "@/models/postModel";
import { TPost } from "@/types/post";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PostDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  await connectDB();

  const post = await Post.findById(id)
    .populate({
      path: "user",
      select: "name role",
    })
    .populate({
      path: "categories",
      select: "title",
    })
    .lean<TPost>();
  console.log(post);
  if (!post) return notFound();

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/posts"
          className="text-zinc-400 hover:text-white transition mb-6 inline-block"
        >
          ← Back to posts
        </Link>

        <article className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 shadow-lg">
          {/* Title */}
          <h1 className="text-3xl font-bold mb-4">{post.title}</h1>

          {/* Author */}
          <div className="text-sm text-zinc-400 mb-4">
            👤 {post.user.name} ({post.user.role})
          </div>

          {/* Body */}
          <p className="text-zinc-300 text-lg leading-relaxed mb-6">
            {post.body}
          </p>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-6">
            {post.categories?.map((cat) => (
              <span
                key={cat.title}
                className="px-3 py-1 text-xs rounded-full bg-blue-900/40 text-blue-300"
              >
                {cat.title}
              </span>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {post.tags?.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs rounded-full bg-zinc-800 text-zinc-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}

import { createCommentAction } from "@/actions/commentAction";
import { connectDB } from "@/lib/db";
import { Comment } from "@/models/commentModel";
import { Post } from "@/models/postModel";
import { User } from "@/models/userModel";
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

  if (!post) return notFound();

  const comments = await Comment.find({ post: id })
    .populate({
      path: "user",
      model: User, // Populates the creator of the comment
      select: "name",
    })
    .sort({ createdAt: -1 }) // Shows newest comments first
    .lean();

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
            {post.tags?.map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1 text-xs rounded-full bg-zinc-800 text-zinc-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        </article>
        <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 shadow-lg mt-4">
          <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
            💬 Comments <span>({comments?.length || 0})</span>
          </h2>

          {/* Comment Input Form */}
          <form action={createCommentAction} className="mb-4">
            <div className="flex flex-col gap-3">
              <input type="hidden" name="postId" value={id} />
              <textarea
                name="body"
                placeholder="Write a thoughtful comment..."
                rows={3}
                required
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition resize-none text-sm"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-white text-black hover:bg-zinc-200 font-medium px-4 py-2 rounded-lg text-sm transition shadow-sm"
                >
                  Post Comment
                </button>
              </div>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-4">
            {!comments || comments.length === 0 ? (
              <p className="text-zinc-500 text-sm italic py-4 text-center">
                No comments yet. Be the first to share your thoughts!
              </p>
            ) : (
              comments.map((comment) => (
                <div
                  key={comment._id}
                  className="border-b border-zinc-800/60 last:border-none pb-4 last:pb-0"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="font-semibold text-sm text-zinc-200">
                      {comment.user?.name}
                    </span>
                    <span className="text-[11px] text-zinc-500">
                      •{" "}
                      {comment.createdAt
                        ? new Date(comment.createdAt).toLocaleDateString()
                        : "Just now"}
                    </span>
                  </div>
                  <p className="text-zinc-400 text-sm leading-relaxed pl-1">
                    {comment.body}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

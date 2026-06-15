import { TPost } from "@/types/post";
import Link from "next/link";
import React from "react";

export default function PostCard({ post }: { post: TPost }) {
  return (
    <article className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-lg hover:border-zinc-700 transition">
      <Link href={`/posts/${post._id}`}>
        {/* Title */}
        <h2 className="text-xl font-semibold mb-2 line-clamp-2">
          {post.title}
        </h2>

        {/* Meta info */}
        <div className="text-xs text-zinc-500 flex items-center gap-3 mb-3">
          <span>👤 {post.user.name}</span>
          <span>({post.user.role})</span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>

        {/* Body */}
        <p className="text-zinc-400 mb-4 line-clamp-4">{post.body}</p>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-3">
          {post.categories?.map((cat, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs rounded-full bg-blue-900/40 text-blue-300"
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
              className="px-2 py-1 text-xs rounded-full bg-zinc-800 text-zinc-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      </Link>
    </article>
  );
}

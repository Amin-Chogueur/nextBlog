import PostsSkeleton from "@/components/PostSkeleton";
import React from "react";

export default function Loading() {
  return (
    <div className="min-h-screen bg-zinc-950 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="h-10 w-48 bg-zinc-800 rounded animate-pulse mb-8" />
        <PostsSkeleton />
      </div>
    </div>
  );
}

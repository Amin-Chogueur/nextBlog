export default function PostDetailsSkeleton() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-3xl mx-auto">
        {/* Back link skeleton */}
        <div className="h-4 w-32 bg-zinc-800 rounded animate-pulse mb-6" />
        <article className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 shadow-lg animate-pulse">
          {/* Title */}
          <div className="h-8 w-3/4 bg-zinc-800 rounded mb-6" />

          {/* Body */}
          <div className="space-y-3 mb-8">
            <div className="h-4 bg-zinc-800 rounded w-full" />
            <div className="h-4 bg-zinc-800 rounded w-full" />
            <div className="h-4 bg-zinc-800 rounded w-5/6" />
            <div className="h-4 bg-zinc-800 rounded w-4/6" />
            <div className="h-4 bg-zinc-800 rounded w-3/6" />
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            <div className="h-6 w-16 bg-zinc-800 rounded-full" />
            <div className="h-6 w-20 bg-zinc-800 rounded-full" />
            <div className="h-6 w-14 bg-zinc-800 rounded-full" />
            <div className="h-6 w-18 bg-zinc-800 rounded-full" />
          </div>

          {/* Footer stats */}
        </article>
      </div>
    </div>
  );
}

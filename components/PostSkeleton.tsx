export default function PostsSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 9 }).map((_, index) => (
        <article
          key={index}
          className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-lg animate-pulse"
        >
          {/* Title */}
          <div className="h-6 w-3/4 bg-zinc-800 rounded mb-4" />

          {/* Body */}
          <div className="space-y-2 mb-4">
            <div className="h-4 bg-zinc-800 rounded" />
            <div className="h-4 bg-zinc-800 rounded" />
            <div className="h-4 w-5/6 bg-zinc-800 rounded" />
            <div className="h-4 w-2/3 bg-zinc-800 rounded" />
          </div>

          {/* Tags */}
          <div className="flex gap-2 mb-4">
            <div className="h-6 w-16 bg-zinc-800 rounded-full" />
            <div className="h-6 w-20 bg-zinc-800 rounded-full" />
            <div className="h-6 w-14 bg-zinc-800 rounded-full" />
          </div>

          {/* Footer */}
        </article>
      ))}
    </div>
  );
}

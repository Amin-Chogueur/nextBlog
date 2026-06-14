import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="text-8xl font-bold text-zinc-800 mb-4">404</div>

        <h1 className="text-3xl font-bold mb-3">Post Not Found</h1>

        <p className="text-zinc-400 mb-8">
          The post you`re looking for does`t exist or may have been removed.
        </p>

        <Link
          href="/posts"
          className="inline-flex items-center px-6 py-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors"
        >
          ← Back to Posts
        </Link>
      </div>
    </div>
  );
}

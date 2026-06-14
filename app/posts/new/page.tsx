import { createNewPost } from "@/actions/potsActions";
import FormBtn from "@/components/FormBtn";
import { connectDB } from "@/lib/db";
import { Category } from "@/models/categoryModel";
import { TCategory } from "@/types/category";
import Link from "next/link";

export default async function CreatePostForm() {
  await connectDB();
  const categories: TCategory[] = await Category.find().lean();
  return (
    <form
      action={createNewPost}
      className="max-w-2xl mx-auto space-y-6 p-6 border rounded-lg"
    >
      <h1 className="text-center text-3xl">Create New Post</h1>

      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium mb-2">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="Enter post title"
          className="w-full border rounded-md px-4 py-2"
        />
      </div>

      {/* Body */}
      <div>
        <label htmlFor="body" className="block text-sm font-medium mb-2">
          Body
        </label>
        <textarea
          id="body"
          name="body"
          rows={8}
          placeholder="Write your post..."
          className="w-full border rounded-md px-4 py-2"
        />
      </div>

      {/* Tags */}
      <div>
        <label htmlFor="tags" className="block text-sm font-medium mb-2">
          Tags
        </label>
        <input
          id="tags"
          name="tags"
          type="text"
          placeholder="react,nextjs,mongodb"
          className="w-full border rounded-md px-4 py-2"
        />
        <p className="text-sm text-gray-500 mt-1">Separate tags with commas.</p>
      </div>

      {/* Categories */}
      <div>
        <label className="block text-sm font-medium mb-2">Categories</label>

        <div className="flex  flex-wrap gap-2 items-center">
          {/* Select */}
          {categories.map((category) => (
            <label key={category._id} className="flex  items-center gap-2">
              <input
                type="checkbox"
                name="categories"
                value={category._id.toString()}
              />
              {category.title}
            </label>
          ))}

          {/* Create new category button */}
          <Link
            href="/categories/new"
            className="whitespace-nowrap  p-2 rounded-md bg-white text-black"
          >
            + New
          </Link>
        </div>
      </div>

      <FormBtn title="Post" />
    </form>
  );
}

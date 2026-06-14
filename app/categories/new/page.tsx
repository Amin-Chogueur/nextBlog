import { createNewCategory } from "@/actions/categoryActions";
import FormBtn from "@/components/FormBtn";

export default function CreateCategoryForm() {
  return (
    <form
      action={createNewCategory}
      className="max-w-2xl mx-auto space-y-6 p-6 border rounded-lg"
    >
      <h1 className="text-center text-3xl">Create New Category</h1>
      <input
        name="title"
        placeholder="Category name"
        className="border p-2 w-full"
      />

      <FormBtn title="Category" />
    </form>
  );
}

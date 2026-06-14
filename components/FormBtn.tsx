"use client";

import { useFormStatus } from "react-dom";

export default function FormBtn({ title }: { title: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="px-4 py-2 rounded-md cursor-pointer  bg-white text-black "
    >
      {pending ? "Creating..." : `Create ${title}`}
    </button>
  );
}

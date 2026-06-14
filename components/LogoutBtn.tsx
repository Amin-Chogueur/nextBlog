"use client";

import { useRouter } from "next/navigation";
import { FormEvent } from "react";

export default function LogoutBtn() {
  const route = useRouter();
  async function logout(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    if (res.ok) {
      route.refresh();
    }
  }
  return (
    <form onSubmit={logout}>
      <button
        type="submit"
        className="bg-white cursor-pointer text-black p-1 rounded"
      >
        Logout
      </button>
    </form>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const initialState = {
  email: "",
  password: "",
};

export default function LoginPage() {
  const route = useRouter();
  const [form, setForm] = useState(initialState);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm(initialState);
      route.refresh();
      route.push("/posts");
    }
  };

  return (
    <div className="flex items-center justify-center mt-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-zinc-900 p-6 rounded-xl border border-zinc-800 space-y-4"
      >
        <h1 className="text-2xl font-bold text-white text-center">
          Welcome Back
        </h1>

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-2 bg-black border border-zinc-700 rounded"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full p-2 bg-black border border-zinc-700 rounded"
        />

        <button className="w-full bg-white text-black py-2 rounded font-medium">
          Login
        </button>
      </form>
    </div>
  );
}

import { getCurrentUser } from "@/lib/getCurrentUser";
import Link from "next/link";
import LogoutBtn from "./LogoutBtn";
import { Ttoken } from "@/types/token";

export default async function Header() {
  const user = (await getCurrentUser()) as Ttoken;

  return (
    <header className="container mx-auto border-b-2 border-amber-100 py-3">
      <nav className="flex justify-between items-center">
        <h1>
          NextBlog{" "}
          {user ? (
            <span className="text-sm text-red-500">( hello {user.name} )</span>
          ) : null}
        </h1>
        <ul className="flex items-center gap-3">
          <li>
            <Link href={"/"}>Home</Link>
          </li>
          <li>
            <Link href={"/posts"}>Posts</Link>
          </li>
          {user ? (
            <li>
              <LogoutBtn />
            </li>
          ) : (
            <>
              <li>
                <Link href="/login">Login</Link>
              </li>
              <li>
                <Link href="/register">Register</Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}

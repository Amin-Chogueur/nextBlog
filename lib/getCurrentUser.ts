import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export async function getCurrentUser() {
  const token = (await cookies()).get("nextBlogtoken")?.value;

  if (!token) return null;

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!);

    return payload;
  } catch {
    return null;
  }
}

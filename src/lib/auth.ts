import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

const secretKey = process.env.JWT_SECRET || "super-secret-key-projecthub-2026";
const key = new TextEncoder().encode(secretKey);

export async function setSession(userId: string, role: string) {
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 1 week
  const token = await new SignJWT({ userId, role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(key);

  const cookieStore = await cookies();
  cookieStore.set("auth_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires,
  });
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  try {
    if (!token) return { userId: undefined, role: undefined };
    const { payload } = await jwtVerify(token, key, { algorithms: ["HS256"] });
    return { userId: payload.userId as string, role: payload.role as string };
  } catch (err) {
    return { userId: undefined, role: undefined };
  }
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete("auth_token");
}

export function isFaculty(role: string | undefined) {
  return role === "FACULTY" || role === "faculty" || role === "reviewer" || role === "HOD" || role === "admin";
}

export function isAdmin(role: string | undefined) {
  return role === "ADMIN" || role === "admin";
}

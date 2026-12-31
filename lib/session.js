import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

const secret = new TextEncoder().encode(process.env.SESSION_SECRET);
const sevenDays = 60 * 60 * 24 * 7;

// Save a signed cookie in the browser after login
export async function createSession(userId) {
  const token = await new SignJWT({ userId: String(userId) })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(secret);

  const cookieStore = await cookies();
  cookieStore.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: sevenDays,
    path: "/",
  });
}

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}

// Returns the logged in user, or null
export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  if (!token) return null;

  let userId;
  try {
    const { payload } = await jwtVerify(token, secret);
    userId = payload.userId;
  } catch {
    return null;
  }

  await connectDB();
  const user = await User.findById(userId);
  if (!user) return null;

  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    assignedChapters: user.assignedChapters,
    avatarUrl: user.avatarUrl,
    totalScore: user.totalScore,
  };
}

// For public pages: if the database is down, treat the visitor as a guest
export async function getVisitor() {
  try {
    return await getCurrentUser();
  } catch (error) {
    console.error("Session error:", error.message);
    return null;
  }
}

// Use this at the top of a protected page
export async function requireRole(roles) {
  const user = await getCurrentUser();

  if (!user) redirect("/login");
  if (!roles.includes(user.role)) redirect("/unauthorized");

  return user;
}

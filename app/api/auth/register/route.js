import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { createSession } from "@/lib/session";
import { validateRegister } from "@/lib/validation";
import User from "@/models/User";

export async function POST(request) {
  try {
    const body = await request.json();
    const values = {
      name: String(body.name || "").trim(),
      email: String(body.email || "").trim().toLowerCase(),
      password: String(body.password || ""),
      confirmPassword: String(body.confirmPassword || ""),
    };

    const errors = validateRegister(values);
    if (Object.keys(errors).length > 0) {
      return Response.json({ errors }, { status: 400 });
    }

    await connectDB();

    const oldUser = await User.findOne({ email: values.email });
    if (oldUser) {
      return Response.json(
        { errors: { email: "This email is already registered" } },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(values.password, 10);
    const user = await User.create({
      name: values.name,
      email: values.email,
      passwordHash,
    });

    await createSession(user._id);
    return Response.json({ message: "Account created" }, { status: 201 });
  } catch (error) {
    console.error("Register error:", error.message);
    return Response.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

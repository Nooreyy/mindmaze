import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { createSession } from "@/lib/session";
import { validateLogin } from "@/lib/validation";
import User from "@/models/User";

export async function POST(request) {
  try {
    const body = await request.json();
    const values = {
      email: String(body.email || "").trim().toLowerCase(),
      password: String(body.password || ""),
    };

    const errors = validateLogin(values);
    if (Object.keys(errors).length > 0) {
      return Response.json({ errors }, { status: 400 });
    }

    await connectDB();

    const user = await User.findOne({ email: values.email });
    const passwordIsCorrect =
      user && (await bcrypt.compare(values.password, user.passwordHash));

    if (!passwordIsCorrect) {
      return Response.json(
        { message: "Wrong email or password" },
        { status: 401 }
      );
    }

    await createSession(user._id);
    return Response.json({ message: "Logged in" });
  } catch (error) {
    console.error("Login error:", error.message);
    return Response.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { validateLogin } from "@/lib/validation";

export default function LoginPage() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: "" });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validateLogin(values);
    setErrors(newErrors);
    setMessage("");

    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (response.ok) {
        router.push("/dashboard");
        return;
      }

      setErrors(data.errors || {});
      setMessage(data.message || "");
    } catch {
      setMessage("Cannot reach the server. Check your internet.");
    }
    setLoading(false);
  }

  return (
    <>
      <h1 className="text-4xl text-gold">Welcome Back</h1>
      <p className="mt-2 text-muted">Your case is waiting, Detective.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
        <Button
          type="submit"
          variant="gold"
          className="w-full"
          disabled={loading}
        >
          {loading ? "Checking..." : "Login"}
        </Button>
      </form>

      {message && (
        <p role="alert" className="mt-4 text-center text-red-400">
          {message}
        </p>
      )}

      <p className="mt-6 text-center text-muted">
        New detective?{" "}
        <Link href="/register" className="text-gold hover:underline">
          Create an account
        </Link>
      </p>
    </>
  );
}

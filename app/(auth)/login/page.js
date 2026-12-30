"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { validateLogin } from "@/lib/validation";

export default function LoginPage() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: "" });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validateLogin(values);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setMessage("");
      return;
    }

    // The real login API will be called here
    setMessage("Form is correct! Real login comes in the next phase.");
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
        <Button type="submit" variant="gold" className="w-full">
          Login
        </Button>
      </form>

      {message && (
        <p role="status" className="mt-4 text-center text-gold">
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

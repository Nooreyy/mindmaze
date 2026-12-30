"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { validateRegister } from "@/lib/validation";

export default function RegisterPage() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: "" });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validateRegister(values);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setMessage("");
      return;
    }

    // The real register API will be called here
    setMessage("Form is correct! Real accounts come in the next phase.");
  }

  return (
    <>
      <h1 className="text-4xl text-gold">Join the Case</h1>
      <p className="mt-2 text-muted">Create your detective account.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <Input
          label="Full name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />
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
          autoComplete="new-password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
        <Input
          label="Confirm password"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />
        <Button type="submit" variant="gold" className="w-full">
          Create Account
        </Button>
      </form>

      {message && (
        <p role="status" className="mt-4 text-center text-gold">
          {message}
        </p>
      )}

      <p className="mt-6 text-center text-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-gold hover:underline">
          Login
        </Link>
      </p>
    </>
  );
}

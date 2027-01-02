"use client";

import Button from "@/components/ui/Button";

// Next.js shows this when a page has a problem, for example no database
export default function ErrorPage() {
  return (
    <main role="alert" className="px-4 py-32 text-center">
      <h1 className="text-5xl text-gold">Something went wrong</h1>
      <p className="mt-4 mb-8 text-muted">
        Please check your internet and try again.
      </p>
      <Button variant="gold" onClick={() => window.location.reload()}>
        Try Again
      </Button>
    </main>
  );
}

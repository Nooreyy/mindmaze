import Button from "@/components/ui/Button";

// Next.js shows this for every wrong address
export default function NotFound() {
  return (
    <main className="px-4 py-32 text-center">
      <h1 className="text-5xl text-gold">This trail goes cold</h1>
      <p className="mt-4 mb-8 text-muted">
        We could not find the page you are looking for.
      </p>
      <Button href="/" variant="gold">
        Back to Home
      </Button>
    </main>
  );
}

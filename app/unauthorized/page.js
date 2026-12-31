import Button from "@/components/ui/Button";

export default function UnauthorizedPage() {
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-4xl text-gold">Access Denied</h1>
      <p className="mt-4 mb-8 text-muted">
        This room is sealed. Your account does not have permission to enter.
      </p>
      <Button href="/dashboard" variant="outline">
        Back to Dashboard
      </Button>
    </main>
  );
}

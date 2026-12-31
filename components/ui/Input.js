// "as" can be "input", "textarea" or "select"
export default function Input({
  label,
  name,
  error,
  as: Field = "input",
  ...props
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm text-muted">
        {label}
      </label>
      <Field
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`w-full rounded-lg border bg-ink/60 px-4 py-3 text-ivory outline-none transition duration-300 placeholder:text-muted/60 focus:border-gold focus:shadow-[0_0_20px] focus:shadow-gold/25 ${
          error ? "border-crimson" : "border-gold/20"
        }`}
        {...props}
      />
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

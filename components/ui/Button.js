import Link from "next/link";

const base =
  "inline-block cursor-pointer rounded-lg px-6 py-3 text-center font-semibold transition duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50";

const variants = {
  primary:
    "bg-linear-to-r from-burgundy to-crimson/80 text-ivory shadow-[0_0_18px] shadow-crimson/30 hover:shadow-[0_0_32px] hover:shadow-crimson/60",
  gold: "bg-gold text-ink shadow-[0_0_18px] shadow-gold/25 hover:shadow-[0_0_32px] hover:shadow-gold/60",
  outline:
    "border border-gold/50 text-gold hover:border-gold hover:bg-gold/10 hover:shadow-[0_0_24px] hover:shadow-gold/30",
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  ...props
}) {
  const styles = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={styles} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}

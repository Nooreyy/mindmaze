export default function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-gold/15 bg-panel/60 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_0_35px] hover:shadow-gold/15 ${className}`}
    >
      {children}
    </div>
  );
}
 
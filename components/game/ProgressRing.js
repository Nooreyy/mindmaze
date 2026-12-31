export default function ProgressRing({ done, total }) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div
      className="grid size-28 shrink-0 place-items-center rounded-full shadow-[0_0_25px] shadow-gold/25"
      style={{
        background: `conic-gradient(var(--color-gold) ${percent}%, #2a3040 ${percent}%)`,
      }}
    >
      <div className="grid size-22 place-items-center rounded-full bg-ink text-xl">
        {percent}%
      </div>
    </div>
  );
}

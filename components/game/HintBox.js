// Shows the hint, or a button to buy it
export default function HintBox({ hint, onHint }) {
  if (hint) {
    return (
      <p className="rounded-lg border-l-2 border-gold bg-gold/10 px-4 py-3">
        {hint}
      </p>
    );
  }

  return (
    <button
      type="button"
      onClick={onHint}
      className="cursor-pointer text-gold underline-offset-4 hover:underline"
    >
      Need a hint? (−50 points)
    </button>
  );
}

import Image from "next/image";

export default function SuspectList({ suspects }) {
  return (
    <section>
      <h2 className="text-3xl text-gold">The Suspects</h2>
      <p className="mt-2 text-muted">
        When you find the right clue, a suspect has more to say.
      </p>

      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {suspects.map((suspect) => (
          <li
            key={suspect.key}
            className="flex gap-5 rounded-2xl border border-gold/20 bg-panel/60 p-5"
          >
            <div className="relative h-36 w-28 shrink-0 overflow-hidden rounded-lg border border-gold/30">
              <Image
                src={suspect.image}
                alt={suspect.name}
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="text-2xl">{suspect.name}</h3>
              <p className="text-sm text-gold">
                {suspect.role}, {suspect.age}
              </p>
              <p className="mt-3">“{suspect.statement}”</p>
              {suspect.followUp && (
                <p className="mt-3 border-l-2 border-crimson pl-3 text-ivory/90">
                  “{suspect.followUp}”
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

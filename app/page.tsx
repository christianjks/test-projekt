export default function Home() {
  const features = [
    {
      icon: "⚡",
      title: "Blitzschnell",
      description:
        "Gebaut mit Next.js und optimiert für maximale Performance – Seiten laden in Millisekunden.",
    },
    {
      icon: "🎨",
      title: "Modern gestaltet",
      description:
        "Cleanes, dunkles Design mit Tailwind CSS. Keine unnötige Komplexität, nur das Wesentliche.",
    },
    {
      icon: "🚀",
      title: "Sofort deploybar",
      description:
        "Ein Klick bis zur Produktion. Vercel macht das Deployment so einfach wie nie zuvor.",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center flex-1 px-6 py-32 text-center">
        <span className="mb-6 inline-block rounded-full border border-zinc-700 bg-zinc-900 px-4 py-1.5 text-sm text-zinc-400 tracking-wide">
          Vibe Coding &mdash; Episode 1
        </span>
        <h1 className="max-w-2xl text-5xl font-bold tracking-tight leading-tight sm:text-6xl">
          Mein erstes{" "}
          <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            Vibe Coding
          </span>{" "}
          Projekt
        </h1>
        <p className="mt-6 max-w-xl text-lg text-zinc-400 leading-relaxed">
          Von der Idee zur laufenden App in einem Rutsch. Mit KI als
          Co-Pilot, modernen Tools und einer Portion Mut zum Ausprobieren.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <button className="rounded-full bg-violet-600 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-500">
            Loslegen
          </button>
          <button className="rounded-full border border-zinc-700 px-8 py-3 text-sm font-semibold text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-50">
            Mehr erfahren
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 pb-32">
        <div className="mx-auto max-w-4xl grid gap-6 sm:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 transition-colors hover:border-zinc-600"
            >
              <div className="mb-4 text-3xl">{feature.icon}</div>
              <h3 className="mb-2 text-lg font-semibold text-zinc-50">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

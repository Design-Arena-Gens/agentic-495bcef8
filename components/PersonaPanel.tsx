import { doryYounessPersona } from '@/lib/brandProfile';

export function PersonaPanel() {
  const persona = doryYounessPersona;

  return (
    <section className="rounded-3xl bg-white p-6 shadow-md">
      <header className="mb-4">
        <h2 className="text-2xl">Brand Persona</h2>
        <p className="text-sm text-brand/80">{persona.tagline}</p>
      </header>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-brand/70">
            Tone & Voice
          </h3>
          <ul className="mt-2 space-y-1 text-sm text-brand/90">
            {persona.tone.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-brand/70">
            Differentiators
          </h3>
          <ul className="mt-2 space-y-1 text-sm text-brand/90">
            {persona.differentiators.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-brand/70">
            Value Propositions
          </h3>
          <ul className="mt-2 space-y-1 text-sm text-brand/90">
            {persona.valueProposition.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-brand/70">
            Ideal Clients
          </h3>
          <ul className="mt-2 space-y-1 text-sm text-brand/90">
            {persona.idealClients.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-brand/70">Hashtags</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {persona.hashtags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-brand/5 px-3 py-1 text-xs font-semibold text-brand/90"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

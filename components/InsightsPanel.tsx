const insights = [
  {
    title: 'Experiential Hooks',
    description:
      'Lead with emotion-rich storytelling anchored in sensory details. Invite the audience to imagine the transformation rather than listing features.'
  },
  {
    title: 'Video-first Narrative',
    description:
      'Prioritise Reels and short-form video walkthroughs. Focus on signature transitions, lighting reveals, and human-scale shots for relatability.'
  },
  {
    title: 'Thought Leadership',
    description:
      'Publish bi-weekly LinkedIn essays on spatial storytelling, sustainable luxury, and hospitality design trends to build category authority.'
  },
  {
    title: 'Community Polling',
    description:
      'Use interactive Stories and polls to gather audience insights on design preferences and integrate the responses in future content.'
  }
];

const growthChecklist = [
  'Repurpose hero projects across all platforms with platform-native formats.',
  'Layer paid amplification on top performing organic posts targeting luxury homeowners.',
  'Capture qualitative insights from comments and direct messages to inform offers.',
  'Integrate calendared testimonials and materials spotlights into every campaign cycle.'
];

export function InsightsPanel() {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-md">
      <header className="mb-4">
        <h2 className="text-2xl">Digital Marketing Intelligence</h2>
        <p className="text-sm text-brand/80">
          Continually updated best practices tailored to Dory Youness’ brand position.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {insights.map((insight) => (
          <div key={insight.title} className="rounded-2xl border border-brand/10 bg-brand/5 p-4">
            <h3 className="text-sm font-semibold text-brand">{insight.title}</h3>
            <p className="mt-2 text-sm text-brand/80">{insight.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-brand/10 p-4">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-brand/70">
          Weekly Growth Checklist
        </h3>
        <ul className="mt-2 space-y-2 text-sm text-brand/80">
          {growthChecklist.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

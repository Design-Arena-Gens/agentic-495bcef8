'use client';

import { useState, useTransition } from 'react';
import type { CampaignObjective, CampaignStrategy } from '@/lib/types';
import { generateStrategyAction } from '@/app/actions';

const objectives = [
  { value: 'brand_awareness', label: 'Brand Awareness' },
  { value: 'lead_generation', label: 'Lead Generation' },
  { value: 'portfolio_showcase', label: 'Portfolio Showcase' },
  { value: 'community_engagement', label: 'Community Engagement' },
  { value: 'product_launch', label: 'Product or Service Launch' }
];

export function StrategyPlanner() {
  const [strategy, setStrategy] = useState<CampaignStrategy | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleGenerate = (formData: FormData) => {
    const objective = (formData.get('objective')?.toString() ??
      'brand_awareness') as CampaignObjective;
    const focusPillar = formData.get('focusPillar')?.toString() ?? 'Spatial Storytelling';
    const targetAudience =
      formData.get('targetAudience')?.toString() ??
      'Luxury residential homeowners seeking bespoke interiors';
    const callToAction =
      formData.get('callToAction')?.toString() ?? 'Book a concept session with the studio.';
    const promotionFocus =
      formData.get('promotionFocus')?.toString() ?? 'the recently completed hospitality suite';

    startTransition(async () => {
      const generated = await generateStrategyAction({
        objective,
        focusPillar,
        targetAudience,
        callToAction,
        promotionFocus
      });
      setStrategy(generated);
    });
  };

  return (
    <section className="rounded-3xl bg-white p-6 shadow-md">
      <header className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-2xl">Campaign Strategy Lab</h2>
          <p className="text-sm text-brand/80">
            Input campaign parameters to automatically craft a distribution strategy.
          </p>
        </div>
        <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand/70">
          Digital Marketing Expert Mode
        </span>
      </header>

      <form
        className="grid gap-5 md:grid-cols-2"
        action={(formData) => {
          handleGenerate(formData);
        }}
      >
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-brand">Primary Objective</label>
          <select
            name="objective"
            className="rounded-xl border border-brand/20 px-3 py-2 text-sm shadow-inner focus:border-brand focus:outline-none"
            defaultValue="brand_awareness"
          >
            {objectives.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-brand">Focus Pillar</label>
          <input
            name="focusPillar"
            defaultValue="Spatial Storytelling"
            className="rounded-xl border border-brand/20 px-3 py-2 text-sm shadow-inner focus:border-brand focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-2 md:col-span-2">
          <label className="text-sm font-semibold text-brand">Target Audience</label>
          <input
            name="targetAudience"
            defaultValue="Luxury residential homeowners seeking bespoke interiors."
            className="rounded-xl border border-brand/20 px-3 py-2 text-sm shadow-inner focus:border-brand focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-brand">Call to Action</label>
          <input
            name="callToAction"
            defaultValue="Book a concept session with the studio."
            className="rounded-xl border border-brand/20 px-3 py-2 text-sm shadow-inner focus:border-brand focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-brand">Promotion Focus</label>
          <input
            name="promotionFocus"
            defaultValue="our latest experiential hospitality project"
            className="rounded-xl border border-brand/20 px-3 py-2 text-sm shadow-inner focus:border-brand focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="md:col-span-2 inline-flex items-center justify-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-brand/90 disabled:opacity-50"
        >
          {isPending ? 'Generating Strategy…' : 'Generate Campaign Strategy'}
        </button>
      </form>

      {strategy && (
        <div className="mt-6 space-y-5">
          <div>
            <h3 className="text-lg font-semibold text-brand">{strategy.headline}</h3>
            <p className="mt-2 text-sm text-brand/80">{strategy.narrative}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-brand/70">
              Visual Direction
            </h4>
            <ul className="mt-2 space-y-2 text-sm text-brand/90">
              {strategy.visualDirection.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-brand/70">
              Content Angles
            </h4>
            <ul className="mt-2 space-y-2 text-sm text-brand/90">
              {strategy.contentAngles.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-brand/70">
              Distribution Plan
            </h4>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {strategy.distributionPlan.map((plan) => (
                <div key={plan.platform} className="rounded-2xl border border-brand/10 p-3 text-sm">
                  <h5 className="font-semibold capitalize">{plan.platform}</h5>
                  <p className="mt-1 text-brand/80">Cadence: {plan.cadence}</p>
                  <p className="mt-1 text-brand/80">Format: {plan.format}</p>
                  <ul className="mt-2 space-y-1 text-brand/70">
                    {plan.optimizationTips.map((tip) => (
                      <li key={tip}>• {tip}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-brand/70">
              Priority Metrics
            </h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {strategy.metrics.map((metric) => (
                <span
                  key={metric}
                  className="rounded-full bg-brand/5 px-3 py-1 text-xs font-semibold text-brand/80"
                >
                  {metric}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

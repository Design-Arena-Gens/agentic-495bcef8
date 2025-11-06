'use client';

import { useMemo } from 'react';
import { getPlatformIntegrationStatus } from '@/lib/marketingAgent';

const pipelineSteps = [
  {
    title: 'Content Ideation',
    description: 'Generate longlist of angles mapped to strategic pillars and audience triggers.'
  },
  {
    title: 'Creative Production',
    description:
      'Use the media prompts to brief photography, render generation, or video editing workflow.'
  },
  {
    title: 'Review & Refinement',
    description:
      'Collaborate with clients and partners, refining messaging for each platform prior to scheduling.'
  },
  {
    title: 'Automation & Publishing',
    description:
      'Connect platform APIs via environment variables and trigger direct publishing or scheduling.'
  },
  {
    title: 'Performance Intelligence',
    description: 'Track metrics, capture learnings, and feed insights back into the campaign lab.'
  }
];

export function AutomationPipeline() {
  const integrations = useMemo(() => getPlatformIntegrationStatus(), []);

  return (
    <section className="rounded-3xl bg-white p-6 shadow-md">
      <header className="mb-4">
        <h2 className="text-2xl">Automation Command Center</h2>
        <p className="text-sm text-brand/80">
          Connect official APIs to enable direct publishing. The agent manages orchestration and
          reporting.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {integrations.map((integration) => (
          <div key={integration.platform} className="rounded-2xl border border-brand/10 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-brand">{integration.label}</span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  integration.connected ? 'bg-green-100 text-green-800' : 'bg-brand/10 text-brand'
                }`}
              >
                {integration.connected ? 'Connected' : 'Not Connected'}
              </span>
            </div>
            <p className="mt-2 text-sm text-brand/80">{integration.instructions}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {integration.envVars.map((env) => (
                <code
                  key={env}
                  className="rounded-md bg-brand/5 px-2 py-1 text-xs font-semibold text-brand"
                >
                  {env}
                </code>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-brand/60">
          Agentic Marketing Workflow
        </h3>
        <ol className="mt-2 space-y-3 text-sm text-brand/90">
          {pipelineSteps.map((step, index) => (
            <li key={step.title}>
              <span className="mr-2 rounded-full bg-brand/10 px-2 py-1 text-xs font-bold text-brand">
                {index + 1}
              </span>
              <span className="font-semibold">{step.title}:</span> {step.description}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

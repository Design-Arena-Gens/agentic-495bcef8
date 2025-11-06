'use client';

import { useEffect, useMemo, useState, useTransition } from 'react';
import type { GeneratedPost, PlatformKey } from '@/lib/types';
import { generatePostAction, publishPostAction } from '@/app/actions';
import { getPlatformIntegrationStatus } from '@/lib/marketingAgent';

const objectives = [
  { value: 'brand_awareness', label: 'Brand Awareness' },
  { value: 'lead_generation', label: 'Lead Generation' },
  { value: 'portfolio_showcase', label: 'Portfolio Showcase' },
  { value: 'community_engagement', label: 'Community Engagement' },
  { value: 'product_launch', label: 'New Service / Product' }
];

const platforms: { value: PlatformKey; label: string }[] = [
  { value: 'instagram', label: 'Instagram' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'pinterest', label: 'Pinterest' }
];

type PersistedState = {
  caption: string;
  platform: PlatformKey;
  objective: string;
};

const STORAGE_KEY = 'dory-agent-latest-post';

export function PostGenerator() {
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformKey>('instagram');
  const [selectedObjective, setSelectedObjective] = useState<string>('brand_awareness');
  const [post, setPost] = useState<GeneratedPost | null>(null);
  const [isGenerating, startGenerating] = useTransition();
  const [isPublishing, startPublishing] = useTransition();
  const [statusMessage, setStatusMessage] = useState<string>('');
  const integrations = useMemo(() => getPlatformIntegrationStatus(), []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const cached = window.localStorage.getItem(STORAGE_KEY);
    if (cached) {
      try {
        const parsed: PersistedState = JSON.parse(cached);
        setSelectedPlatform(parsed.platform);
        setSelectedObjective(parsed.objective);
        setPost({
          platform: parsed.platform,
          hook: '',
          body: parsed.caption,
          hashtags: [],
          mediaPrompts: [],
          cta: '',
          idealPostTime: '',
          distributionNotes: ''
        });
      } catch {
        // ignore parse errors
      }
    }
  }, []);

  useEffect(() => {
    if (!post) return;
    if (typeof window === 'undefined') return;
    const payload: PersistedState = {
      caption: `${post.hook}\n\n${post.body}\n\n${post.cta}\n\n${post.hashtags.join(' ')}`.trim(),
      platform: post.platform,
      objective: selectedObjective
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [post, selectedObjective]);

  const handleGenerate = () => {
    startGenerating(async () => {
      const generated = await generatePostAction({
        platform: selectedPlatform,
        objective: selectedObjective
      });
      setPost(generated);
    });
  };

  const handlePublish = () => {
    if (!post) return;
    const caption = `${post.hook}\n\n${post.body}\n\n${post.cta}\n\n${post.hashtags.join(' ')}`.trim();
    startPublishing(async () => {
      try {
        const result = await publishPostAction({
          platform: post.platform,
          caption
        });
        setStatusMessage(result.message);
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : 'Unable to post. Check integration credentials.';
        setStatusMessage(message);
      }
    });
  };

  const integration = integrations.find((item) => item.platform === selectedPlatform);

  return (
    <section className="rounded-3xl bg-white p-6 shadow-md">
      <header className="mb-4">
        <h2 className="text-2xl">Content Creation Studio</h2>
        <p className="text-sm text-brand/80">
          Generate platform-tailored posts infused with Dory Youness’ brand voice.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-brand">Platform</label>
          <select
            value={selectedPlatform}
            onChange={(event) => setSelectedPlatform(event.target.value as PlatformKey)}
            className="rounded-xl border border-brand/20 px-3 py-2 text-sm focus:border-brand focus:outline-none"
          >
            {platforms.map((platform) => (
              <option key={platform.value} value={platform.value}>
                {platform.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2 md:col-span-2">
          <label className="text-sm font-semibold text-brand">Objective</label>
          <div className="flex flex-wrap gap-2">
            {objectives.map((objective) => {
              const isActive = objective.value === selectedObjective;
              return (
                <button
                  key={objective.value}
                  type="button"
                  onClick={() => setSelectedObjective(objective.value)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-brand text-white shadow-lg'
                      : 'bg-brand/10 text-brand hover:bg-brand/20'
                  }`}
                >
                  {objective.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="inline-flex items-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-brand/90 disabled:opacity-60"
        >
          {isGenerating ? 'Generating…' : 'Generate Post'}
        </button>
        <button
          type="button"
          onClick={handlePublish}
          disabled={!post || isPublishing}
          className="inline-flex items-center rounded-xl border border-brand px-4 py-2 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white disabled:opacity-50"
        >
          {isPublishing ? 'Publishing…' : 'Publish via Connectors'}
        </button>

        <button
          type="button"
          disabled={!post}
          onClick={() => {
            if (!post || typeof navigator === 'undefined') return;
            const caption = `${post.hook}\n\n${post.body}\n\n${post.cta}\n\n${post.hashtags.join(' ')}`.trim();
            navigator.clipboard.writeText(caption);
            setStatusMessage('Copied caption to clipboard.');
          }}
          className="inline-flex items-center rounded-xl bg-brand-accent px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-accent/90 disabled:opacity-50"
        >
          Copy Caption
        </button>
      </div>

      {integration && (
        <div className="mt-6 rounded-2xl border border-brand/10 bg-brand/5 p-4">
          <h3 className="text-sm font-semibold text-brand">Integration Status</h3>
          <p className="mt-1 text-xs uppercase tracking-wide text-brand/70">{integration.label}</p>
          <p className="mt-2 text-sm text-brand/80">{integration.instructions}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {integration.envVars.map((envVar) => (
              <code
                key={envVar}
                className="rounded-md bg-white px-2 py-1 text-xs font-semibold text-brand"
              >
                {envVar}
              </code>
            ))}
          </div>
          <p className="mt-2 text-xs font-semibold text-brand">
            {integration.connected ? 'Connected ✓' : 'Not connected'}
          </p>
        </div>
      )}

      {post && (
        <article className="mt-6 rounded-3xl border border-brand/10 bg-brand/5 p-5 text-sm text-brand/90">
          <header className="mb-3 flex items-center justify-between">
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold capitalize">
              {post.platform}
            </span>
            <span className="text-xs text-brand/70">Ideal Post Time: {post.idealPostTime}</span>
          </header>
          <p className="text-lg font-semibold text-brand">{post.hook}</p>
          <p className="mt-3 leading-relaxed">{post.body}</p>
          <p className="mt-3 font-semibold">{post.cta}</p>
          <p className="mt-3 text-brand/70">{post.hashtags.join(' ')}</p>
          <div className="mt-4">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-brand/60">
              Media Direction
            </h4>
            <ul className="mt-2 space-y-2">
              {post.mediaPrompts.map((prompt) => (
                <li key={prompt}>• {prompt}</li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-brand/60">
            Distribution Tip
          </p>
          <p className="text-sm text-brand/70">{post.distributionNotes}</p>
        </article>
      )}

      {statusMessage && (
        <p className="mt-4 text-sm font-semibold text-brand-accent">{statusMessage}</p>
      )}
    </section>
  );
}
